import { defineCollection, z } from 'astro:content';
// import { glob } from 'astro/dist/content/loaders';

export const collections = {
	projects: defineCollection({
		// Load Markdown files in the src/content/projects directory.
		// loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
		type: 'content',
		schema: z.object({
			title: z.string(),
			order: z.coerce.number().optional(),
			description: z.string(),
			publishDate: z.coerce.date(),
			tags: z.array(z.string()),
			// images: z.array(z.string()),
			images: z
			.array(
				z.object({
				src: z.string(), 
				thumbnail: z.string().optional(),             // file path (public/ or /assets)
				description: z.string(),      // caption to overlay
				alt: z.string().optional(),   // optional alt (fallback to description)
				})
			),
			// mainImg: z.string(),
			// img_alt: z.string().optional(),
		}),
	}),
};