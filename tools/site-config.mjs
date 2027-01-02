import { fileURLToPath } from 'node:url';
import { defineConfig, fontProviders } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightThemeBlack from 'starlight-theme-black';
import { mkdirSync, writeFileSync } from 'node:fs';
import { guideSidebar, loadHome, selectContent, ui } from './content.mjs';
import { eventGuide } from './site.mjs';
import { watchContent } from './preview-content.mjs';

function eventLinks({ guide }) {
  function visit(node) {
    if (!node.children) return;
    node.children = node.children.flatMap(child => {
      if (child.type === 'link' && /^\/docs\/(?:max|maxloreserver)\/events\/?(?=[?#]|$)/.test(child.url)) {
        if (!guide) return child.children;
        child.url = child.url.replace(/^\/docs\/[^/]+\/events\/?/, `/docs/${guide}/`);
      }
      if (child.type === 'link' && child.url.startsWith('https://github.com/')) {
        child.data ??= {};
        child.data.hProperties = {...child.data.hProperties,...ui.newWindow};
      }
      visit(child);
      return child;
    });
  }
  return visit;
}

export function siteConfig({
  language = 'en', locale = { label: 'English', lang: 'en' },
  stylesheet = 'brand.css', styles = [], plugins = [watchContent()],
  ignored = [], deny = [], integrations = [],
} = {}) {
  const allowedHosts = (process.env.ALLOWED_HOSTS ?? '').split(',').map(host => host.trim()).filter(Boolean);
  const guide = eventGuide(selectContent());
  const migrated = guide === 'maxloreserver/events';

  return defineConfig({
    site: 'https://lorebox.org',
    output: 'static',
    markdown: { remarkPlugins: [[eventLinks, { guide }]] },
    devToolbar: { enabled: false },
    vite: {
      define: {
        "import.meta.env.HAS_OVERVIEW": JSON.stringify(Boolean(loadHome().overview)),
        "import.meta.env.HAS_MAX_SERVER": JSON.stringify(Boolean(loadHome().overview?.server)),
      },
      resolve: {
        alias: {
          'site-styles': fileURLToPath(new URL('../src/styles/' + stylesheet, import.meta.url)),
        },
      },
      plugins,
      server: {
        allowedHosts,
        watch: { ignored: [...ignored, '**/.scratch/**'] },
        fs: {
          deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/.scratch/**', ...deny],
        },
      },
      preview: { allowedHosts },
    },
    publicDir: './public',
    outDir: './dist',
    cacheDir: './.scratch/cache-' + language,
    integrations: [
      ...integrations,
      ...(migrated ? [{
        name: 'legacy-event-bookmarks',
        hooks: {
          'astro:server:setup'({ server }) {
            server.middlewares.use((req, res, next) => {
              if (!/^\/docs\/max\/events\/?(?:\?|$)/.test(req.url)) return next();
              res.writeHead(302, { Location: req.url.replace('/max/events', '/maxloreserver/events') });
              res.end();
            });
          },
          // Write after indexing so the alias is never a second search result.
          'astro:build:done'({ dir }) {
            const folder = new URL('docs/max/events/', dir);
            mkdirSync(folder, { recursive: true });
            writeFileSync(new URL('index.html', folder), `<!doctype html>
<meta charset="utf-8"><meta name="robots" content="noindex"><title>MaxLoreServer</title>
<script>location.replace('/docs/maxloreserver/events/'+location.search+location.hash)</script>
<noscript><meta http-equiv="refresh" content="0;url=/docs/maxloreserver/events/"></noscript>
<a href="/docs/maxloreserver/events/">MaxLoreServer</a>`);
          },
        },
      }] : []),
      {
        name: 'preview-screenshot-versions',
        hooks: {
          'astro:config:setup'({ command, updateConfig }) {
            if (command === 'dev') {
              const entrypoint = fileURLToPath(new URL('./preview-images.mjs', import.meta.url));
              updateConfig({ image: { service: { entrypoint } } });
            }
          },
        },
      },
      starlight({
        title: 'LoreBox',
        markdown: { processedDirs: [`content/${language}/docs`] },
        plugins: [starlightThemeBlack({
          docs: { showMarkdownActions: false },
          navLinks: [{ label: ui.docs, link: '/docs/' }],
        })],
        customCss: ['./src/styles/docs.css', ...styles],
        components: {
          Header: './src/components/DocsHeader.astro',
          PageTitle: './src/components/GuideTitle.astro',
          Pagination: './src/components/GuidePagination.astro',
          MarkdownContent: './src/components/GuideContent.astro',
          ThemeProvider: './src/components/ThemeProvider.astro',
          MobileMenuFooter: './src/components/MobileMenuFooter.astro',
        },
        locales: { root: locale },
        sidebar: guideSidebar(),
      }),
      {
        name: 'local-documentation-fonts',
        hooks: {
          'astro:config:setup'({ config }) {
            // Keep the theme's font variables and preload behavior with locked local files.
            for (const font of config.fonts ?? []) {
              if (!['--font-geist', '--font-geist-mono'].includes(font.cssVariable)) continue;
              const family = font.cssVariable.slice('--font-'.length);
              font.provider = fontProviders.local();
              font.options = {
                variants: [{
                  src: [`@fontsource-variable/${family}/files/${family}-latin-wght-normal.woff2`],
                  weight: '100 900',
                }],
              };
            }
          },
        },
      },
    ],
  });
}
