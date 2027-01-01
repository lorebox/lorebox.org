# Contributing to the LoreBox website

Thanks for helping improve the LoreBox website and help center. A broken link, a confusing instruction, or a layout problem on a phone is a good place to start.

Follow the [code of conduct](CODE_OF_CONDUCT.md) in discussions and contributions. For security or privacy concerns, see [SECURITY.md](SECURITY.md).

## Report an issue

In a GitHub issue, include the page URL, steps to reproduce the problem, what you expected, and what happened. For display problems, include your browser, device, and window size. If a guide differs from what you see in LoreBox, tell us your LoreBox version and account role. Redact private information from screenshots.

## Make a change

1. Fork the repository and create a branch from the latest `main`.
2. Follow the [README](README.md) to install dependencies and start the development server.
3. Focus each change on one problem. Write site content, code comments, test descriptions, and commit messages in English.

Start each guide with the task the reader wants to complete and the permissions they need. Give the steps in order, use the labels readers see in the interface, and explain how to verify that the task succeeded. Use fictional data in examples.

To add a guide, create a Markdown file in the appropriate section under `content/en/docs/`. Set `title` and `description` in the frontmatter. For example, if you create `content/en/docs/files/example.md`, take these steps.

- Add `docs/files/example.md` to `content/release.json`.
- Insert `files/example` in `guideGroups.files` in `tools/site.mjs` where the guide belongs in the reading order.
- Open `/docs/files/example/` in your browser. Check the sidebar, links to the previous and next guides, and links from other pages to the new guide.

Reuse existing images when possible. For new images, include alt text and identify the source and license. Use the English interface for product screenshots. Never commit real user data or credentials.

## Test and submit

Run `npm test` and `npm run build`. If you changed a layout or interaction, run the browser tests described in the README and check light and dark themes on desktop and mobile. If you edited a guide, try searching for it in the built site.

Open a pull request against `main`. Describe the problem, list the affected pages, and tell us which checks you ran. Include before-and-after screenshots for visual changes. If you couldn't run a check, explain why.

Submit only work you have the right to contribute. Unless you explicitly state otherwise, Section 5 of the [Apache License 2.0](LICENSE) applies to contributions you intentionally submit for inclusion in this project. Keep the original licenses and required credits for any third-party materials.
