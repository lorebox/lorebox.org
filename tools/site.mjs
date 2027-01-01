import { readFileSync, realpathSync, statSync } from 'node:fs';
import { resolve, sep } from 'node:path';

export function englishContent(entries = JSON.parse(readFileSync('content/release.json', 'utf8'))) {
  const base = 'content/en';
  const root = resolve(base) + sep;
  if (!Array.isArray(entries)) throw new Error('Expected a release list');
  for (const entry of entries) {
    // Literal file names only: the collection loader interprets patterns as globs.
    if (typeof entry !== 'string' || entry !== 'home.json' && !/^docs\/(?:[\w-]+\/)*[\w-]+\.md$/.test(entry)) {
      throw new Error('Invalid release entry: ' + entry);
    }
    if (!statSync(base + '/' + entry, { throwIfNoEntry: false })?.isFile() ||
        !realpathSync(base + '/' + entry).startsWith(root)) {
      throw new Error('Missing English entry: ' + entry);
    }
  }
  if (!entries.includes('home.json')) throw new Error('Missing release entry: home.json');
  return { base, pages: entries.filter(entry => entry.startsWith('docs/')) };
}

const guideGroups = {
  start: ['start/workspace', 'start/device'],
  account: ['account/profile', 'account/security'],
  repositories: ['repositories/list', 'repositories/create', 'repositories/members'],
  files: ['files/browse', 'files/locks'],
  versions: ['versions/branches', 'versions/compare', 'versions/comments', 'versions/notifications'],
  spaces: ['spaces/manage', 'spaces/invitations'],
  rules: ['rules/configure', 'rules/checks'],
  hooks: ['hooks/configure', 'hooks/deliveries', 'hooks/examples'],
  admin: ['admin/access', 'admin/resources', 'admin/command-hooks'],
  roles: ['repositories/roles', 'roles/custom'],
  settings: ['settings/registration', 'settings/smtp', 'settings/reserved', 'settings/uploads', 'settings/s3'],
  servers: ['servers/choose', 'servers/register', 'servers/status', 'max/events'],
  maxloreserver: ['install', 'operations', 'events', 'command-hooks', 'http-hooks', 'upgrade']
    .map(slug => 'maxloreserver/' + slug),
  help: ['help/diagnose'],
};

export function readHome({ base }) {
  return JSON.parse(readFileSync(base + '/home.json', 'utf8'));
}

export function eventGuide({ pages }) {
  const matches = ['max/events', 'maxloreserver/events'].filter(path => pages.includes(`docs/${path}.md`));
  if (matches.length > 1) throw new Error('Duplicate MaxLoreServer event guides');
  return matches[0];
}

export function sidebar({ pages }, labels, groups) {
  eventGuide({ pages });
  const dedicated = pages.filter(page => page.startsWith('docs/maxloreserver/'))
    .map(page => page.slice(5, -3));
  const ordered = [...new Set([...guideGroups.maxloreserver, ...dedicated])];
  groups ??= Object.entries({...guideGroups, maxloreserver: ordered}).map(
    ([key, paths]) => [labels[key], paths]);
  const sidebar = [{ slug: 'docs' }];
  for (const [label, paths] of groups) {
    const items = paths.map(path => 'docs/' + path).filter(slug => pages.includes(slug + '.md'));
    if (items.length) sidebar.push({ label, items });
  }
  return sidebar;
}
