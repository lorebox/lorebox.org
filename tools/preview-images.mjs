import sharp from 'astro/assets/services/sharp';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';

// Astro caches /_image for a year even when a same-sized capture replaces its source.
export default {
  ...sharp,
  async getURL(options, config) {
    const url = await sharp.getURL(options, config);
    const src = options.src?.src;
    const name = src?.match(/\/src\/assets\/screenshots\/([\w.-]+\.png)(?:\?|$)/)?.[1];
    if (!name) return url;
    const bytes = await readFile('src/assets/screenshots/' + name);
    const version = createHash('sha256').update(bytes).digest('hex').slice(0, 16);
    return url + '&v=' + version;
  },
};
