import { glob } from "astro/loaders";
import { defineCollection, z } from "astro:content";

// One folder per language: content/<collection>/<lang>/<file>.mdx (e.g.
// projects/en/beep.mdx and projects/fr/beep.mdx). Versions of the same entry
// share a `permalink`; the folder gives their language (see lib/content.ts).

const project = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    permalink: z.string(),
    logo: z.string().optional(),
    contributors: z.array(z.string()).optional(),
    publishedAt: z.date().optional(),
    tags: z.array(z.string()).optional(),
    links: z
      .object({
        website: z.string().optional(),
        github: z.string().optional(),
        gitlab: z.string().optional(),
      })
      .optional(),
    status: z.enum(["active", "inactive", "archived"]).optional(),
    type: z.enum(["personal", "university"]).optional(),
    license: z.string().optional(),
    headingMarkers: z.boolean().default(false), // "##" / "###" before the headings instead of a rule above sections
    isAvailable: z.boolean().default(true),
    isDisplayedOnHomepage: z.boolean().default(true),
  }),
});

const article = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/articles" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    permalink: z.string(),
    thumbnail: z.string().optional(),
    authors: z.array(z.string()).optional(),
    publishedAt: z.date().optional(),
    isAvailable: z.boolean().default(true),
    isDisplayedOnHomepage: z.boolean().default(true),
  }),
});

const openSource = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/open-source" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    permalink: z.string(),
    repo: z.string(), // e.g. "ferriskey/ferriskey"
    ref: z.string(), // e.g. "#768"
    href: z.string().url(), // the pull request, issue or commit
    publishedAt: z.date().optional(),
    tags: z.array(z.string()).optional(),
    links: z.record(z.string()).optional(),
    isAvailable: z.boolean().default(true),
    isDisplayedOnHomepage: z.boolean().default(true),
  }),
});

const talk = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/talks" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    permalink: z.string(),
    event: z.string(),
    location: z.string().optional(),
    publishedAt: z.date(), // date of the talk
    tags: z.array(z.string()).optional(),
    links: z.record(z.string()).optional(), // e.g. slides, video, event
    isAvailable: z.boolean().default(true),
    isDisplayedOnHomepage: z.boolean().default(true),
  }),
});

export const collections = { article, project, openSource, talk };
