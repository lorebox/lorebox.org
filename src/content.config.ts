import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { docsSchema } from '@astrojs/starlight/schema';
import { selectContent } from '../tools/content.mjs';

const { base, pages } = selectContent();
export const collections = {
  docs: defineCollection({
    loader: glob({ base, pattern: pages }),
    schema: docsSchema(),
  }),
};
