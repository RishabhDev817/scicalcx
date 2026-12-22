// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import remarkMath from 'remark-math';
import remarkDisplayMath from './src/plugins/remark-display-math.mjs';
import rehypeKatex from 'rehype-katex';
import { isIndexable } from './src/data/indexable.ts';
import { readdirSync, readFileSync, appendFileSync } from 'node:fs';

const LOCALES = ['es', 'ja', 'fr', 'de', 'nl', 'pt', 'ko', 'it'];

// Workers static assets add the trailing slash with a 307, so Google keeps the non-slash URLs indexed.
// Emit an explicit 301 for every built page instead.
const permanentSlashRedirects = {
  name: 'permanent-slash-redirects',
  hooks: {
    'astro:build:done': ({ dir, pages }) => {
      const rules = pages
        .map((p) => p.pathname.replace(/\/$/, ''))
        .filter((path) => path && !path.includes('.') && !['404', '500'].includes(path))
        .map((path) => `/${path} /${path}/ 301`);
      // Untranslated blog posts: send /<lang>/blog/<slug> to the English article.
      const blogFiles = readdirSync(BLOG_DIR, { recursive: true }).map(String).filter((f) => f.endsWith('.md'));
      const enSlugs = blogFiles.filter((f) => !f.includes('/')).map((f) => f.replace(/\.md$/, ''));
      const untranslated = LOCALES.flatMap((lang) =>
        enSlugs
          .filter((slug) => !blogFiles.includes(`${lang}/${slug}.md`))
          .flatMap((slug) => [`/${lang}/blog/${slug} /blog/${slug}/ 301`, `/${lang}/blog/${slug}/ /blog/${slug}/ 301`])
      );
      appendFileSync(
        new URL('_redirects', dir),
        `\n# Generated: untranslated blog posts\n${untranslated.join('\n')}\n\n# Generated: permanent trailing-slash redirects\n${rules.join('\n')}\n`
      );
    },
  },
};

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
    locales: ['en', ...LOCALES],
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
  integrations: [
    permanentSlashRedirects,
    sitemap({
      filter: (page) => isIndexable(new URL(page).pathname),
      serialize(item) {
        const lastmod = blogLastmod.get(item.url);
        return lastmod ? { ...item, lastmod } : item;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});

