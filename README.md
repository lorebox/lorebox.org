# LoreBox website and help center

LoreBox is a self-hosted collaboration platform where developers and creators manage code and digital assets in the same repository. This repository contains the source for [lorebox.org](https://lorebox.org/) and the [LoreBox help center](https://lorebox.org/docs/).

Astro generates the static site, Starlight powers the help center, and Pagefind provides full-text search. You can edit and preview the site locally without installing LoreBox or connecting to a running LoreBox server.

[LoreBox](https://github.com/lorebox/lorebox) · [MaxLoreServer](https://github.com/lorebox/maxloreserver) · [Download a package](https://lorebox.org/maxloreserver/)

## Local development

Use Node.js 26.13.0 and npm 12.2.2.

```sh
git clone https://github.com/lorebox/lorebox.org.git
cd lorebox.org
npm ci
npm run preview
```

Open the local URL printed in your terminal. Visit `/` for the home page or `/docs/` for the help center. To try a change, edit `content/en/docs/repositories/create.md` and visit `/docs/repositories/create/`. Press Ctrl+C to stop the server.

## Where to make changes

| Task | Files |
| --- | --- |
| Update the home page or MaxLoreServer overview | `content/en/home.json` |
| Edit a help article | `content/en/docs/` |
| Add a guide to the site and sidebar | `content/release.json` and `tools/site.mjs` |
| Change pages, components, or styles | `src/pages/`, `src/components/`, `src/styles/` |
| Edit interface text and search keywords | `tools/en.mjs` |

## Test and build

```sh
npm test
npm run build
npm run dist
```

The build writes the site to `dist/` and checks local links, anchors, and images. You can filter guides on the help center home page during development. To check full-text search and the sitemap, preview the built site with `npm run dist`. Rebuild after editing files to see your changes in that preview.

Before running browser tests, stop the preview server and install the Chromium build that Playwright uses. On Linux, make sure the required system libraries are installed.

```sh
npx --no-install playwright install chromium --only-shell
npm run test:preview
npm run test:en
```

The last command tests the existing build. If you have GNU Make, you can run `make test-browser` to rebuild the site and run both browser test suites.

## Contributing

We welcome corrections to guides, new examples, and improvements to the site. Read the [contributing guide](CONTRIBUTING.md) and [code of conduct](CODE_OF_CONDUCT.md) before submitting changes. To report a security issue privately, follow the [security reporting instructions](SECURITY.md).

## License

The project's original code and documentation are licensed under the [Apache License 2.0](LICENSE). Third-party materials retain their own licenses. See the [third-party notices](THIRD_PARTY_NOTICES.md).

You may use the included LoreBox logos, site icons, and product screenshots when you fork this project, modify the source, or build and preview the site. You may also redistribute these assets with the project or a modified version of it. LoreBox retains its rights to the brand. Do not present a modified site as the official LoreBox website or imply that LoreBox endorses or supports your project.
