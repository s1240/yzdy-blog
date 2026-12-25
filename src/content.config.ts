import { glob } from 'astro/loaders'
import { defineCollection } from 'astro:content'
import { z } from 'astro/zod'
import { POSTS_CONFIG } from '~/config'
import type { CoverLayout, PostType } from '~/types'

// 后台（Pages CMS）留空的字段可能写成空字符串或 null
const blankToUndefined = (value: unknown) => (value === '' || value === null ? undefined : value)

const posts = defineCollection({
  loader: glob({
    pattern: '**/*.{md,mdx}',
    base: './src/content/posts',
  }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        description: z.string().default(''),
        pubDate: z.coerce.date(),
        tags: z.preprocess(blankToUndefined, z.array(z.string()).optional()),
        updatedDate: z.date().optional(),
        author: z.string().default(POSTS_CONFIG.author),
        cover: z.preprocess(blankToUndefined, image().optional()),
        ogImage: image().optional(),
        recommend: z.boolean().default(false),
        postType: z.custom<PostType>().optional(),
        coverLayout: z.custom<CoverLayout>().optional(),
        pinned: z.boolean().default(false),
        draft: z.boolean().default(false),
        video: z.preprocess(
          blankToUndefined,
          z
            .object({
              file: z.string().nullish(),
              fileTall: z.string().nullish(),
              posterTall: z.string().nullish(),
              bilibili: z.string().nullish(),
              poster: z.string().nullish(),
              autoplay: z.boolean().nullish(),
            })
            .optional(),
        ),
        license: z.string().optional(),
      })
      .transform((data) => ({
        ...data,
        ogImage: POSTS_CONFIG.ogImageUseCover && data.cover ? data.cover : data.ogImage,
      })),
})

const projects = defineCollection({
  loader: glob({
    pattern: '**/*.{md,mdx}',
    base: './src/content/projects',
  }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      description: z.string(),
      githubUrl: z.string(),
      website: z.string(),
      type: z.string(),
      icon: z.union([image(), z.string()]).optional(),
      imageClass: z.string().optional(),
      star: z.number(),
      fork: z.number(),
      draft: z.boolean().default(false),
    }),
})

const slides = defineCollection({
  loader: glob({
    pattern: '**/*.{md,mdx}',
    base: './src/content/slides',
  }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    pubDate: z.date().default(() => new Date()),
    draft: z.boolean().default(false),
  }),
})

export const collections = { posts, projects, slides }
