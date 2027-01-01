import { resolve } from 'node:path';

// These files are read via fs, outside Vite's module dependency graph.
export function watchContent(language = 'en', extra = []) {
  const inputs = new Set([resolve(`content/${language}/home.json`), ...extra.map(file => resolve(file))]);
  return {
    name: 'preview-content',
    apply: 'serve',
    configureServer({ watcher, ws }) {
      watcher.on('change', file => {
        if (inputs.has(resolve(file))) ws.send({ type: 'full-reload' });
      });
    },
  };
}
