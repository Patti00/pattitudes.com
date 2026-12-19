import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
	// Every Markdown file in src/content/blog/ is a post; its file name is its URL.
	loader: glob({ base: './src/content/blog', pattern: '**/*.md' }),
	schema: z.object({
		title: z.string(),
		/** One line under the title, in lists and at the top of the post. */
		description: z.string(),
		pubDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
		/** Drafts show while you run `npm run dev`, but are left out of the built site. */
		draft: z.boolean().default(false),
	}),
});

export const collections = { blog };
