import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const news = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/news" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    // pairs the ro/en versions of the same item for the language switcher
    translationId: z.string(),
    // optional cover image (path under public/), shown on cards and at the top of the article
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    // which part of the picture stays visible when it is cropped, e.g. "center 70%"
    imagePosition: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { news };
