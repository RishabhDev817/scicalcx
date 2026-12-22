import fs from 'node:fs';
import path from 'node:path';

const BLOG_DIR = path.resolve('src/content/blog');
const files = fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith('.md')).sort();

function parseFrontmatter(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!m) return { fm: {}, body: raw };
  const fm = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([a-zA-Z0-9_]+):\s*(.+)$/);
    if (kv) {
      let val = kv[2].trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      fm[kv[1]] = val;
    }
  }
  return { fm, body: m[2] };
}

function getShingles6(text) {
  const words = text
    .toLowerCase()
    .replace(/\$[^$]+\$/g, ' ')
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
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

const records = [];
let failures = 0;

for (const file of files) {
  const raw = fs.readFileSync(path.join(BLOG_DIR, file), 'utf8');
  const { fm, body: fullBody } = parseFrontmatter(raw);
  // Diagram markup is not prose.
  const body = fullBody.replace(/<figure[\s\S]*?<\/figure>/g, '');
  const isNew = (fm.pubDate || '') >= '2026-12-18';

  const words = body.replace(/```[\s\S]*?```/g, ' ').trim().split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const h2Count = (body.match(/^##\s+/gm) || []).length;
  const titleLen = (fm.title || '').length;
  const descLen = (fm.description || '').length;
  const hasPractice = /practice problems/i.test(body);
  const internalLinks = (body.match(/\]\(\/[^)]+\)/g) || []).length;

  // Strip KaTeX and markdown links before checking stray [ or ]
  const strippedForBrackets = body
    .replace(/\$\$[\s\S]*?\$\$/g, ' ')
    .replace(/\$[^$\n]+\$/g, ' ')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/\[[^\]]*\]\([^)]*\)/g, ' ');
  const hasStrayBrackets = /[\[\]]/.test(strippedForBrackets);
  const hasBadWords = /\blorem\b|\bTODO\b/i.test(strippedForBrackets);

  // Check paragraph lengths (blocks separated by blank lines, excluding headings/lists/math/tables)
  const blocks = body.split(/\r?\n\s*\r?\n/);
  let maxParaWords = 0;
  for (const blk of blocks) {
    const t = blk.trim();
    if (!t || t.startsWith('#') || t.startsWith('* ') || t.startsWith('- ') || t.startsWith('1.') || t.startsWith('|') || t.startsWith('$$') || t.startsWith('```') || t.startsWith('<svg')) continue;
    const wc = t.split(/\s+/).filter(Boolean).length;
    if (wc > maxParaWords) maxParaWords = wc;
  }

  const issues = [];
  if (isNew) {
    if (wordCount < 1200 || wordCount > 2500) issues.push(`words=${wordCount}`);
    if (h2Count < 3) issues.push(`h2=${h2Count}`);
    if (descLen < 120 || descLen > 160) issues.push(`descLen=${descLen}`);
    if (titleLen >= 60) issues.push(`titleLen=${titleLen}`);
    if (!hasPractice) issues.push('missing-practice');
    if (internalLinks < 2) issues.push(`links=${internalLinks}`);
    if (hasStrayBrackets) issues.push('stray-brackets');
    if (hasBadWords) issues.push('lorem/TODO');
    if (maxParaWords > 120) issues.push(`maxPara=${maxParaWords}`);
  }

  if (issues.length > 0) failures++;
  records.push({ file, isNew, wordCount, h2Count, titleLen, descLen, internalLinks, maxParaWords, issues, shingles: getShingles6(body) });
}

for (let i = 0; i < records.length; i++) {
  if (!records[i].isNew) continue;
  for (let j = 0; j < records.length; j++) {
    if (i === j) continue;
    const sim = jaccard(records[i].shingles, records[j].shingles);
    if (sim > 0.15) {
      records[i].issues.push(`overlap(${records[j].file}=${(sim * 100).toFixed(1)}%)`);
      failures++;
    }
  }
}

for (const r of records) {
  const tag = r.isNew ? (r.issues.length ? `FAIL [${r.issues.join(', ')}]` : 'PASS') : 'LEGACY';
  console.log(`${r.file} | ${tag} | words=${r.wordCount} | h2=${r.h2Count} | title=${r.titleLen} | desc=${r.descLen} | links=${r.internalLinks} | maxPara=${r.maxParaWords}`);
}

if (failures > 0) {
  console.error(`check-articles failed with ${failures} issue(s).`);
  process.exit(1);
}
