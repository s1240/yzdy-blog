import { defineConfig } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'
import react from '@astrojs/react'
import mdx from '@astrojs/mdx'
import sitemap from '@astrojs/sitemap'
import robotsTxt from 'astro-robots-txt'
import expressiveCode from 'astro-expressive-code'
import { remarkPlugins, rehypePlugins } from './plugins'
import { SITE } from './src/config'

export default defineConfig({
  site: SITE.website,
  base: SITE.base,
  // 允许文章封面和正文从这些来源加载远程图片
  image: {
    remotePatterns: [
      { protocol: 'https', hostname: 'storage.ghost.io' },
      { protocol: 'https', hostname: 'eltonlabs.org' },
      { protocol: 'https', hostname: 'www.ssp.sh' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'viewport',
  },
  vite: {
    plugins: [tailwindcss()],
    build: {
      chunkSizeWarningLimit: 1500,
    },
  },
  markdown: {
    syntaxHighlight: false,
    remarkPlugins,
    rehypePlugins,
  },
  integrations: [expressiveCode(), mdx(), react(), sitemap({ filter: (page) => !page.includes('/admin') }), robotsTxt()],
})
