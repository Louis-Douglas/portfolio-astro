import { defineCollection, z } from 'astro:content';
// import { glob } from 'astro/dist/content/loaders';

export const collections = {
	work: defineCollection({
		// Load Markdown files in the src/content/work directory.
		// loader: glob({ base: './src/content/work', pattern: '**/*.md' }),
		type: 'content',
		schema: z.object({
			title: z.string(),
			order: z.coerce.number().optional(),
			description: z.string(),
			publishDate: z.coerce.date(),
			tags: z.array(z.string()),
			images: z.array(z.string()),
			// mainImg: z.string(),
			// img_alt: z.string().optional(),
		}),
	}),
};