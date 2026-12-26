import { glob } from 'astro/loaders'
import { defineCollection } from 'astro:content'
import { z } from 'astro/zod'
import { POSTS_CONFIG } from '~/config'
import type { CoverLayout, PostType } from '~/types'

// 后台（Pages CMS）留空的字段可能写成空字符串或 null
const blankToUndefined = (value: unknown) => (value === '' || value === null ? undefined : value)

// 标签：去掉空项和开头的 #；会让网址失效的符号换成外形相近的字符
const cleanTags = (value: unknown) => {
  if (!Array.isArray(value)) return blankToUndefined(value)
  return value
    .map((tag) =>
      String(tag ?? '')
        .trim()
        .replace(/^[#＃]+/, '')
        .replace(/#/g, '♯')
        .replace(/\//g, '-')
        .replace(/\?/g, '？')
        .replace(/%/g, '％')
        .trim(),
    )
    .filter(Boolean)
}

const toggle = z.preprocess(blankToUndefined, z.boolean().default(false))

const posts = defineCollection({
  loader: glob({
    pattern: '**/*.{md,mdx}',
    base: './src/content/posts',
  }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        description: z.preprocess(blankToUndefined, z.string().default('')),
        pubDate: z.coerce.date(),
        tags: z.preprocess(cleanTags, z.array(z.string()).optional()),
        updatedDate: z.date().optional(),
        author: z.string().default(POSTS_CONFIG.author),
        cover: z.preprocess(blankToUndefined, image().optional()),
        ogImage: image().optional(),
        recommend: toggle,
        postType: z.custom<PostType>().optional(),
        coverLayout: z.custom<CoverLayout>().optional(),
        pinned: toggle,
        draft: toggle,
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
