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
    if (entry.isDirectory()) {
      out.push(...walkHtml(full));
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      out.push(full);
    }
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

function decodeEntities(str) {
  return str
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&#x27;/gi, "'");
}

function stripTags(html) {
  return decodeEntities(
    html
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
      .replace(/<svg\b[^>]*>[\s\S]*?<\/svg>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
  );
}

function extractMainText(html) {
  const mainMatch = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  const body = mainMatch ? mainMatch[1] : html;
  const cleaned = body
    .replace(/<nav\b[^>]*>[\s\S]*?<\/nav>/gi, ' ')
    .replace(/<footer\b[^>]*>[\s\S]*?<\/footer>/gi, ' ');
  return stripTags(cleaned);
}

function getShingles(words, k = 5) {
  const set = new Set();
  if (words.length < k) return set;
  for (let i = 0; i <= words.length - k; i++) {
    set.add(words.slice(i, i + k).join(' '));
  }
  return set;
}

function jaccard(a, b) {
  if (a.size === 0 || b.size === 0) return 0;
  let inter = 0;
  const [small, large] = a.size <= b.size ? [a, b] : [b, a];
  for (const x of small) {
    if (large.has(x)) inter++;
  }
  return inter / (a.size + b.size - inter);
}

const files = walkHtml(DIST_DIR).sort();
const builtUrls = new Set(files.map(fileToUrl));

const rows = [];
const titleMap = new Map();
const descMap = new Map();
const brokenLinks = [];
const missingAltImages = [];
const flaggedPhrases = [];

const PHRASES = ['coming soon', 'under construction', 'lorem ipsum', 'todo', 'placeholder'];

for (const file of files) {
  const url = fileToUrl(file);
  const html = fs.readFileSync(file, 'utf8');

  const langMatch = html.match(/<html\b[^>]*\blang=["']([^"']+)["']/i);
  const lang = langMatch ? langMatch[1] : 'unknown';

  const titleMatch = html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
  const title = titleMatch ? decodeEntities(titleMatch[1].trim()) : '';

  const descMatch =
    html.match(/<meta\b[^>]*name=["']description["'][^>]*content=["']([^"']*)["']/i) ||
    html.match(/<meta\b[^>]*content=["']([^"']*)["'][^>]*name=["']description["']/i);
  const desc = descMatch ? decodeEntities(descMatch[1].trim()) : '';

  const canonicalMatch = html.match(/<link\b[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["']/i);
  const hasCanonical = Boolean(canonicalMatch);

  const robotsMatch =
    html.match(/<meta\b[^>]*name=["']robots["'][^>]*content=["']([^"']*)["']/i) ||
    html.match(/<meta\b[^>]*content=["']([^"']*)["'][^>]*name=["']robots["']/i);
  const hasNoindex = robotsMatch ? /noindex/i.test(robotsMatch[1]) : false;

  const h1Count = (html.match(/<h1\b[^>]*>/gi) || []).length;
  const h2Count = (html.match(/<h2\b[^>]*>/gi) || []).length;

  const mainText = extractMainText(html);
  const words = mainText ? mainText.toLowerCase().split(/\s+/).filter(Boolean) : [];
  const wordCount = words.length;

  // Internal links
  const hrefMatches = [...html.matchAll(/<a\b[^>]*\bhref=["']([^"']+)["']/gi)];
  let internalLinkCount = 0;
  for (const m of hrefMatches) {
    let href = m[1].trim();
    if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('javascript:')) continue;
    if (href.startsWith('https://scicalcx.com')) {
      href = href.slice('https://scicalcx.com'.length) || '/';
    } else if (href.startsWith('http://') || href.startsWith('https://') || href.startsWith('//')) {
      continue;
    }
    internalLinkCount++;
    const cleanPath = href.split('#')[0].split('?')[0];
    if (!cleanPath) continue;
    const candidates = [
      cleanPath,
      cleanPath.endsWith('/') ? cleanPath : `${cleanPath}/`,
    ];
    const existsInDist =
      candidates.some((c) => builtUrls.has(c)) ||
      fs.existsSync(path.join(DIST_DIR, cleanPath.replace(/^\//, '')));
    if (!existsInDist) {
      brokenLinks.push({ from: url, href });
    }
  }

  // Images without alt
  const imgMatches = [...html.matchAll(/<img\b([^>]*)>/gi)];
  for (const m of imgMatches) {
    const attrs = m[1];
    if (!/\balt\s*=\s*["'][^"']*["']/i.test(attrs)) {
      missingAltImages.push({ url, tag: m[0].slice(0, 80) });
    }
  }

  // Flagged phrases in visible text (excluding code blocks or script/style)
  const visiblePageText = stripTags(html);
  const lowerVisible = visiblePageText.toLowerCase();
  for (const p of PHRASES) {
    const matched = p === 'todo' ? /\bTODO\b/.test(visiblePageText) : new RegExp(p, 'i').test(lowerVisible);
    if (matched) {
      flaggedPhrases.push({ url, phrase: p });
    }
  }

  if (title) {
    if (!titleMap.has(title)) titleMap.set(title, []);
    titleMap.get(title).push(url);
  }
  if (desc) {
    if (!descMap.has(desc)) descMap.set(desc, []);
    descMap.get(desc).push(url);
  }

  rows.push({
    url,
    lang,
    wordCount,
    h2Count,
    internalLinkCount,
    hasDesc: Boolean(desc),
    descLen: desc.length,
    titleLen: title.length,
    h1Count,
    hasCanonical,
    hasNoindex,
    shingles: getShingles(words, 5),
  });
}

// Print summary table
console.log('=== CONTENT AUDIT TABLE ===');
console.log('URL | Lang | Words | H2 | IntLinks | DescLen | H1 | Canon | Noindex');
for (const r of rows) {
  console.log(
    `${r.url} | ${r.lang} | ${r.wordCount} | ${r.h2Count} | ${r.internalLinkCount} | ${r.hasDesc ? r.descLen : 'MISSING'} | ${r.h1Count} | ${r.hasCanonical ? 'yes' : 'NO'} | ${r.hasNoindex ? 'yes' : 'no'}`
  );
}

const under300 = rows.filter((r) => r.wordCount < 300 && r.url !== '/404' && r.url !== '/500');
console.log(`\n=== PAGES UNDER 300 WORDS (${under300.length}) ===`);
for (const r of under300) {
  console.log(`- ${r.url} (${r.lang}): ${r.wordCount} words${r.hasNoindex ? ' [noindex]' : ''}`);
}

const dupTitles = [...titleMap.entries()].filter(([, urls]) => urls.length > 1);
const dupDescs = [...descMap.entries()].filter(([, urls]) => urls.length > 1);
console.log(`\n=== DUPLICATE TITLES (${dupTitles.length}) & DESCRIPTIONS (${dupDescs.length}) ===`);
for (const [t, urls] of dupTitles) {
  console.log(`Title "${t}": ${urls.join(', ')}`);
}
for (const [d, urls] of dupDescs) {
  console.log(`Desc "${d.slice(0, 60)}...": ${urls.join(', ')}`);
}

const nearDuplicates = [];
for (let i = 0; i < rows.length; i++) {
  for (let j = i + 1; j < rows.length; j++) {
    if (rows[i].shingles.size < 10 || rows[j].shingles.size < 10) continue;
    const sim = jaccard(rows[i].shingles, rows[j].shingles);
    if (sim >= 0.9) {
      nearDuplicates.push({ a: rows[i].url, b: rows[j].url, sim: (sim * 100).toFixed(1) });
    }
  }
}
console.log(`\n=== NEAR-DUPLICATE PAGES >= 90% (${nearDuplicates.length}) ===`);
for (const d of nearDuplicates) {
  console.log(`- ${d.a} <-> ${d.b} (${d.sim}%)`);
}

console.log(`\n=== BROKEN INTERNAL LINKS (${brokenLinks.length}) ===`);
for (const b of brokenLinks) {
  console.log(`- ${b.from} -> ${b.href}`);
}

console.log(`\n=== IMAGES WITHOUT ALT (${missingAltImages.length}) ===`);
for (const im of missingAltImages) {
  console.log(`- ${im.url}: ${im.tag}`);
}

console.log(`\n=== FLAGGED PHRASES (${flaggedPhrases.length}) ===`);
for (const f of flaggedPhrases) {
  console.log(`- ${f.url}: "${f.phrase}"`);
}

const hasFatal =
  brokenLinks.length > 0 ||
  flaggedPhrases.some((f) => f.phrase === 'coming soon' || f.phrase === 'lorem ipsum');

if (hasFatal) {
  console.error('\nAudit failed: found coming soon, lorem ipsum, or broken internal links.');
  process.exit(1);
}
