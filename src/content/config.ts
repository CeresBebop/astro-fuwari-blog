import { defineCollection, z } from "astro:content";

const notesCollection = defineCollection({
	schema: z.object({
		title: z.string(),
		summary: z.string().optional().default(""),
		date: z.date(),
		tags: z.array(z.string()).optional().default([]),
		category: z.string().optional().default(""),
		draft: z.boolean().optional().default(false),
		// Optional override; otherwise remark-reading-time estimates it from the body.
		readingTime: z.number().int().positive().optional(),

		/* For internal use */
		prevTitle: z.string().default(""),
		prevSlug: z.string().default(""),
		nextTitle: z.string().default(""),
		nextSlug: z.string().default(""),
	}),
});

const projectsCollection = defineCollection({
	schema: z.object({
		title: z.string(),
		summary: z.string(),
		date: z.date(),
		tags: z.array(z.string()).optional().default([]),
		draft: z.boolean().optional().default(false),
		demoUrl: z.string().url().optional().or(z.literal("")),
		repoUrl: z.string().url().optional().or(z.literal("")),
		featured: z.boolean().optional().default(false),
		cover: z.string().optional(),
	}),
});

const galleryCollection = defineCollection({
	schema: z.object({
		title: z.string(),
		description: z.string().optional().default(""),
		date: z.date(),
		// Local path under src/assets/gallery (relative to the entry), public path, or https URL.
		image: z.string(),
		category: z.string().optional().default("摄影"),
		exif: z.string().optional(),
		draft: z.boolean().optional().default(false),
	}),
});

const specCollection = defineCollection({
	schema: z.object({}),
});

export const collections = {
	notes: notesCollection,
	projects: projectsCollection,
	gallery: galleryCollection,
	spec: specCollection,
};
