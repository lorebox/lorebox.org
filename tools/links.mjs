import { globSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'parse5';

const origin = 'https://lorebox.org';

export function checkLinks(root) {
  const pages = new Map();
  const links = [];
  for (const file of globSync('**/*.html', { cwd: root })) {
    const ids = new Set();
    pages.set(file, ids);
    function visit(node) {
      const attrs = Object.fromEntries((node.attrs ?? []).map(a => [a.name, a.value]));
      if (attrs.id) ids.add(attrs.id);
      const target = node.tagName === 'a' ? attrs.href : node.tagName === 'img' ? attrs.src : undefined;
      if (target !== undefined) links.push({ file, target });
      node.childNodes?.forEach(visit);
    }
    visit(parse(readFileSync(join(root, file), 'utf8')));
  }

  const errors = [];
  for (const { file, target } of links) {
    try {
      const url = new URL(target, origin + '/' + file.replace(/index\.html$/, ''));
      if (url.origin !== origin) continue;
      let path = decodeURIComponent(url.pathname.slice(1));
      if (path.split('/').includes('..') || path.includes('\\')) throw new Error('Invalid path');
      if (!path || path.endsWith('/')) path += 'index.html';
      if (pages.has(path + '/index.html')) path += '/index.html';
      if (!statSync(join(root, path), {throwIfNoEntry:false})?.isFile()) throw new Error('Missing file');
      if (url.hash && pages.has(path) && !pages.get(path).has(decodeURIComponent(url.hash.slice(1)))) {
        throw new Error('Missing anchor');
      }
    } catch (error) {
      errors.push(`${file} -> ${target} (${error.message})`);
    }
  }
  if (errors.length) throw new Error(errors.join('\n'));
}

if (import.meta.main) checkLinks('dist');
