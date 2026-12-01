import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

const mainImage = z
  .object({
    src: z.string(),
    alt: z.string(),
  })
  .optional();

/** Shown in lists, so it stays a sentence or two, not a paragraph. */
const excerpt = z
  .string()
  .max(200, "Keep the excerpt to 200 characters or fewer; it is shown in lists");

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    publishedAt: z.coerce.date(),
    excerpt,
    mainImage,
    /**
     * A looping, silent video shown in place of the main image on the entry's
     * page. The main image is its poster and what lists and link previews show.
     */
    mainVideo: z.string().optional(),
    /**
     * A note is short, first-hand writing about something built, tested or
     * observed; an article is long-form and stands on its own.
     */
    type: z.enum(["note", "article"]).default("note"),
    /** Optional provenance: the Tokenizados episode a note came from. */
    episode: z.url().optional(),
    /** Replaces the CMS publish toggle: drafts are excluded from the build. */
    draft: z.boolean().default(false),
  }).refine((p) => !p.mainVideo || p.mainImage, {
    message: "A main video needs a main image to use as its poster",
    path: ["mainImage"],
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    publishedAt: z.coerce.date(),
    excerpt,
    mainImage,
    /** Earlier work shown on the homepage too; the rest appears only on /projects. */
    featured: z.boolean().default(false),
    /**
     * `building` projects are current: they link out to their live site and
     * get no detail page. `earlier` projects are history with a detail page.
     */
    status: z.enum(["building", "earlier"]).default("earlier"),
    /** The live site. */
    url: z.url().optional(),
    /** Concrete numbers, shown as they are: numbers over adjectives. */
    stats: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
    /** Secondary links such as docs or packages. */
    links: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
    draft: z.boolean().default(false),
  }).refine((p) => p.status !== "building" || p.url, {
    message: "A building project links out, so it needs a url",
    path: ["url"],
  }),
});

/**
 * A Lab is an interactive experiment exploring one question. The markdown body
 * is the write-up; the slug picks the interactive part on its page.
 */
const labs = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/labs" }),
  schema: z.object({
    title: z.string(),
    publishedAt: z.coerce.date(),
    excerpt,
    /** The one question the Lab explores, stated first on its page and in its homepage row. */
    question: z.string(),
    /** The poster, shown before the interactive part loads. */
    mainImage,
    /** Who built what, when the Lab builds on someone else's work. */
    attribution: z.string().optional(),
    /** Source credits for the images the Lab shows, one per source. */
    imageCredits: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog, projects, labs };
