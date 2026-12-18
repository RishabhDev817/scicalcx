// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import remarkMath from 'remark-math';
import remarkDisplayMath from './src/plugins/remark-display-math.mjs';
import rehypeKatex from 'rehype-katex';
import { readdirSync, readFileSync } from 'node:fs';

// Real content dates for blog URLs (updatedDate || pubDate); other pages get no lastmod rather than a fake one.
const BLOG_DIR = new URL('./src/content/blog/', import.meta.url);
const blogLastmod = new Map();
for (const entry of readdirSync(BLOG_DIR, { recursive: true })) {
  const file = String(entry);
  if (!file.endsWith('.md')) continue;
  const fm = readFileSync(new URL(file, BLOG_DIR), 'utf8');
  const date = (fm.match(/^updatedDate:\s*(\S+)/m) || fm.match(/^pubDate:\s*(\S+)/m))?.[1];
  const parts = file.replace(/\.md$/, '').split('/');
  const path = parts.length === 2 ? `/${parts[0]}/blog/${parts[1]}/` : `/blog/${parts[0]}/`;
  if (date) blogLastmod.set(`https://scicalcx.com${path}`, new Date(date).toISOString());
}

// https://astro.build/config
export default defineConfig({
  site: 'https://scicalcx.com',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es', 'ja', 'fr', 'de', 'nl', 'pt', 'ko', 'it'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  markdown: {
    remarkPlugins: [remarkMath, remarkDisplayMath],
    rehypePlugins: [rehypeKatex],
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
      defaultColor: false,
    },
  },
  integrations: [sitemap({
    serialize(item) {
      const lastmod = blogLastmod.get(item.url);
      return lastmod ? { ...item, lastmod } : item;
    },
  })],
  vite: {
    plugins: [tailwindcss()],
  },
});

