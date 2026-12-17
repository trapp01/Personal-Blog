import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

function removeDupsAndLowerCase(array: string[]) {
	return [...new Set(array.map((str) => str.toLowerCase()))];
}

const titleSchema = z.string().max(60);

const baseSchema = z.object({
	title: titleSchema,
});

const post = defineCollection({
	loader: glob({ base: "./src/content/post", pattern: "**/*.{md,mdx}" }),
	schema: ({ image }) =>
		baseSchema.extend({
			description: z.string(),
			coverImage: z
				.object({
					alt: z.string(),
					src: image(),
				})
				.optional(),
			draft: z.boolean().default(false),
			ogImage: z.string().optional(),
			tags: z.array(z.string()).default([]).transform(removeDupsAndLowerCase),
			publishDate: z
				.string()
				.or(z.date())
				.transform((val) => new Date(val)),
			updatedDate: z
				.string()
				.optional()
				.transform((str) => (str ? new Date(str) : undefined)),
			pinned: z.boolean().default(false),
		}),
});

const note = defineCollection({
	loader: glob({ base: "./src/content/note", pattern: "**/*.{md,mdx}" }),
	schema: baseSchema.extend({
		description: z.string().optional(),
		publishDate: z.iso
			.datetime({ offset: true }) // Ensures ISO 8601 format with offsets allowed (e.g. "2024-01-01T00:00:00Z" and "2024-01-01T00:00:00+02:00")
			.transform((val) => new Date(val)),
	}),
});

const media = defineCollection({
	loader: glob({ base: "./src/content/media", pattern: "**/*.{md,mdx}" }),
	schema: ({ image }) =>
		baseSchema.extend({
			// shared across every media type
			type: z.enum(["music", "movie", "show", "game", "book"]),
			creator: z.string(), // artist / director / author / studio
			status: z.enum(["now", "finished", "backlog"]).default("finished"),
			description: z.string().optional(),
			coverImage: z
				.object({
					alt: z.string(),
					src: image(),
				})
				.optional(),
			// shape of the cover art — omit to use the default for the type (see DEFAULT_COVER_SHAPE)
			coverShape: z.enum(["square", "tall", "poster", "wide"]).optional(),
			tags: z.array(z.string()).default([]).transform(removeDupsAndLowerCase),
			publishDate: z
				.string()
				.or(z.date())
				.transform((val) => new Date(val)), // when I logged it
			draft: z.boolean().default(false),
			// type-specific, all optional
			releaseYear: z.number().int().optional(), // the work's own year — display only
			spotifyUrl: z.url().optional(), // music only
			link: z.url().optional(), // generic external link (IMDb / Steam / etc.)
		}),
});

const project = defineCollection({
	loader: glob({ base: "./src/content/project", pattern: "**/*.{md,mdx}" }),
	schema: baseSchema.extend({
		description: z.string(), // one line, shows on the index and the home list
		status: z
			.enum(["building", "shipped", "ongoing", "experiment", "contributed"])
			.default("building"),
		repo: z.url().optional(),
		link: z.url().optional(), // live site, if there is one
		stack: z.array(z.string()).default([]), // display only, not the site's tag system
		// pins the project to the top of the lists, lowest first; unpinned ones follow by date
		order: z.number().int().positive().optional(),
		// when I started it. Sort key only, never rendered.
		publishDate: z
			.string()
			.or(z.date())
			.transform((val) => new Date(val)),
		draft: z.boolean().default(false),
	}),
});

const tag = defineCollection({
	loader: glob({ base: "./src/content/tag", pattern: "**/*.{md,mdx}" }),
	schema: z.object({
		title: titleSchema.optional(),
		description: z.string().optional(),
	}),
});

export const collections = { post, note, tag, media, project };
