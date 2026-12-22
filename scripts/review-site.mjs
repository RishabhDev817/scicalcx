import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve('dist');
if (!fs.existsSync(DIST_DIR)) {
  console.error('dist/ not found. Run `npx astro build` first.');
  process.exit(1);
}

function walkHtml(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkHtml(full));
    else if (entry.isFile() && entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

function fileToUrl(filePath) {
  const rel = path.relative(DIST_DIR, filePath).replace(/\\/g, '/');
  if (rel === 'index.html') return '/';
  if (rel === '404.html') return '/404';
  if (rel === '500.html') return '/500';
  if (rel.endsWith('/index.html')) return '/' + rel.slice(0, -'index.html'.length);
  return '/' + rel;
}

function stripTags(html) {
  return html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
    .replace(/<svg\b[^>]*>[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function extractMainText(html) {
  const m = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  const body = (m ? m[1] : html)
    .replace(/<nav\b[^>]*>[\s\S]*?<\/nav>/gi, ' ')
    .replace(/<footer\b[^>]*>[\s\S]*?<\/footer>/gi, ' ');
  return stripTags(body);
}

function getShingles6(text) {
  const words = text.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter(Boolean);
  const set = new Set();
  for (let i = 0; i <= words.length - 6; i++) {
    set.add(words.slice(i, i + 6).join(' '));
  }
  return set;
}

function jaccard(a, b) {
  if (a.size === 0 || b.size === 0) return 0;
  let inter = 0;
  const [small, large] = a.size <= b.size ? [a, b] : [b, a];
  for (const x of small) if (large.has(x)) inter++;
  return inter / (a.size + b.size - inter);
}

const files = walkHtml(DIST_DIR).sort();
const urlMap = new Map();
const indexableUrls = new Set();

const titleIssues = [];
const descIssues = [];
const headingSkips = [];
const badClaims = [];
const untranslated = [];
const placeholderPages = [];
const imgIssues = [];
const pages = [];

const CLAIM_PATTERNS = [
  /\bmost accurate\b/i,
  /\btrusted by millions\b/i,
  /\bai-powered\b/i,
  /\bzero tracking\b/i,
  /\bno data collected\b/i,
  /\bcoming soon\b/i,
  /\bunder construction\b/i,
  /\blorem\b/i,
  /\brevolutionary\b/i,
  /\bTODO\b/,
];

for (const file of files) {
  const url = fileToUrl(file);
  const html = fs.readFileSync(file, 'utf8');
  const robotsMatch = html.match(/<meta\b[^>]*name=["']robots["'][^>]*content=["']([^"']*)["']/i);
  const noindex = robotsMatch ? /noindex/i.test(robotsMatch[1]) : false;
  if (!noindex && url !== '/404' && url !== '/500') indexableUrls.add(url);
  urlMap.set(url, { html, noindex });

  const titleMatch = html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
  const title = titleMatch ? titleMatch[1].trim() : '';
  if (!noindex && url !== '/404' && url !== '/500' && title.length >= 60) {
    titleIssues.push({ url, len: title.length, title });
  }

  const descMatch =
    html.match(/<meta\b[^>]*name="description"[^>]*content="([^"]*)"/i) ||
    html.match(/<meta\b[^>]*name='description'[^>]*content='([^']*)'/i);
  const desc = descMatch ? descMatch[1].trim() : '';
  const isCjk = /^\/(ja|ko)\//.test(url);
  const minDesc = isCjk ? 30 : 70;
  if (!noindex && url !== '/404' && url !== '/500' && (desc.length < minDesc || desc.length > 160)) {
    descIssues.push({ url, len: desc.length });
  }

  // Heading skip check
  const headings = [...html.matchAll(/<h([1-6])\b[^>]*>/gi)].map((m) => Number(m[1]));
  for (let i = 1; i < headings.length; i++) {
    if (headings[i] - headings[i - 1] > 1) {
      headingSkips.push({ url, from: headings[i - 1], to: headings[i] });
      break;
    }
  }

  // Image check
  const imgs = [...html.matchAll(/<img\b([^>]*)>/gi)];
  for (const im of imgs) {
    const attrs = im[1];
    if (!/\bwidth\s*=/.test(attrs) || !/\bheight\s*=/.test(attrs) || !/\balt\s*=/.test(attrs)) {
      imgIssues.push({ url, tag: im[0].slice(0, 80) });
    }
  }

  const visible = stripTags(html);
  const mainText = extractMainText(html);
  const words = mainText ? mainText.split(/\s+/).filter(Boolean).length : 0;

  for (const re of CLAIM_PATTERNS) {
    if (re.test(visible)) {
      badClaims.push({ url, match: re.source });
    }
  }

  if (/\[object Object\]/.test(visible) || /\b(meta|nav|footer)\.[a-z]+\.[a-z]+\b/.test(visible)) {
    untranslated.push(url);
  }

  if (/\[(OWNER|CONTACT|CITY)/.test(visible)) {
    placeholderPages.push(url);
  }

  pages.push({ url, words, noindex, shingles: getShingles6(mainText) });
}

// Hreflang check on indexable pages
const hreflangIssues = [];
for (const [url, data] of urlMap.entries()) {
  if (data.noindex || url === '/404' || url === '/500') continue;
  const alts = [...data.html.matchAll(/<link\b[^>]*rel=["']alternate["'][^>]*hreflang=["']([^"']+)["'][^>]*href=["']([^"']+)["']/gi)];
  for (const a of alts) {
    const hrefPath = new URL(a[2]).pathname;
    if (!indexableUrls.has(hrefPath)) {
      hreflangIssues.push({ from: url, lang: a[1], target: hrefPath });
    }
  }
}

// Near duplicate > 30% between different pages
const overlaps = [];
for (let i = 0; i < pages.length; i++) {
  if (pages[i].noindex || pages[i].url === '/404' || pages[i].url === '/500') continue;
  for (let j = i + 1; j < pages.length; j++) {
    if (pages[j].noindex || pages[j].url === '/404' || pages[j].url === '/500') continue;
    const sim = jaccard(pages[i].shingles, pages[j].shingles);
    if (sim > 0.30) {
      overlaps.push({ a: pages[i].url, b: pages[j].url, sim: (sim * 100).toFixed(1) });
    }
  }
}

// Check ads.txt, robots.txt, _headers, sitemap-0.xml
const adsTxt = fs.existsSync(path.join(DIST_DIR, 'ads.txt')) ? fs.readFileSync(path.join(DIST_DIR, 'ads.txt'), 'utf8').trim() : '';
const robotsTxt = fs.existsSync(path.join(DIST_DIR, 'robots.txt')) ? fs.readFileSync(path.join(DIST_DIR, 'robots.txt'), 'utf8') : '';
const headersTxt = fs.existsSync(path.join(DIST_DIR, '_headers')) ? fs.readFileSync(path.join(DIST_DIR, '_headers'), 'utf8') : '';
const sitemapTxt = fs.existsSync(path.join(DIST_DIR, 'sitemap-0.xml')) ? fs.readFileSync(path.join(DIST_DIR, 'sitemap-0.xml'), 'utf8') : '';

const sitemapUrls = [...sitemapTxt.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
const nonIndexableInSitemap = sitemapUrls.filter((u) => !indexableUrls.has(u));

console.log(`=== SITE REVIEW SUMMARY (${pages.length} HTML files, ${indexableUrls.size} indexable) ===`);
console.log(`Title >= 60 chars (${titleIssues.length}):`, titleIssues.slice(0, 15));
console.log(`Desc < 70 or > 160 chars (${descIssues.length}):`, descIssues.slice(0, 15));
console.log(`Heading skips (${headingSkips.length}):`, headingSkips.slice(0, 15));
console.log(`Image attr issues (${imgIssues.length}):`, imgIssues.slice(0, 10));
console.log(`Bad claims / forbidden phrases (${badClaims.length}):`, badClaims);
console.log(`Untranslated / undefined (${untranslated.length}):`, untranslated);
console.log(`Owner placeholders present on (${placeholderPages.length}) pages`);
console.log(`Hreflang pointing to non-indexable (${hreflangIssues.length}):`, hreflangIssues.slice(0, 10));
console.log(`Shingle overlap > 30% (${overlaps.length}):`, overlaps.slice(0, 15));
console.log(`Non-indexable URLs in sitemap-0.xml (${nonIndexableInSitemap.length}):`, nonIndexableInSitemap);
console.log(`ads.txt exact match: ${adsTxt === 'google.com, pub-6912369602230053, DIRECT, f08c47fec0942fa0'}`);
console.log(`robots.txt allows Googlebot & Mediapartners-Google: ${robotsTxt.includes('Googlebot') && robotsTxt.includes('Mediapartners-Google')}`);
console.log(`_headers present: ${headersTxt.length > 0}`);
