import { isExtensionLive } from './extension.ts';

const NON_EN_LANGS = new Set(['es', 'fr', 'de', 'ja', 'nl', 'pt', 'ko', 'it']);

export function normalizeBasePath(pathname: string): { basePath: string; lang: string } {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const parts = clean.split('/').filter(Boolean);
  let lang = 'en';
  if (parts.length > 0 && NON_EN_LANGS.has(parts[0])) {
    lang = parts[0];
    parts.shift();
  }
  const basePath = '/' + parts.join('/');
  return { basePath: basePath === '' ? '/' : basePath, lang };
}

const DEINDEXED_BLOG_POSTS: Record<string, Set<string>> = {
  '/blog/calculator-cpp': new Set(['de', 'es', 'fr', 'it', 'ja', 'ko', 'nl', 'pt']),
  '/blog/pointers-cpp': new Set(['ja', 'ko']),
  '/blog/time-complexity': new Set(['de', 'es', 'ja', 'ko', 'nl']),
};

/**
 * Controls which routes are indexable, included in sitemap, and listed in hreflang alternates.
 * Thin non-English index/tool pages, short translations, and unlaunched extension pages are marked noindex.
 */
export function isIndexable(path: string, lang?: string): boolean {
  const parsed = normalizeBasePath(path);
  const effectiveLang = lang || parsed.lang;
  const basePath = parsed.basePath;

  if (basePath === '/extension' && !isExtensionLive()) {
    return false;
  }

  if (effectiveLang !== 'en' && (basePath === '/blog' || basePath === '/converter')) {
    return false;
  }

  const deindexedLangs = DEINDEXED_BLOG_POSTS[basePath];
  if (deindexedLangs && deindexedLangs.has(effectiveLang)) {
    return false;
  }

  return true;
}
