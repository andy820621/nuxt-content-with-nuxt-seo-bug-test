import { defineCollection, defineContentConfig } from "@nuxt/content";
import { asSeoCollection } from "@nuxtjs/seo/content";
import { z } from "zod/v4";

const testSchema = z.object({
	title: z.string().optional(),
	description: z.string().optional(),
	published: z.boolean().default(true),
	date: z.coerce.date(),
	tags: z.array(z.string()).optional(),
});

export default defineContentConfig({
	collections: {
		content: defineCollection(
			asSeoCollection({
				type: "page",
				source: "**/*.md",
				schema: testSchema, // this schema is ignored
			})
		),
	},
});
