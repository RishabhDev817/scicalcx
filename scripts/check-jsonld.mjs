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

const files = walkHtml(DIST_DIR);
let totalBlocks = 0;
let errors = 0;

for (const file of files) {
  const html = fs.readFileSync(file, 'utf8');
  const matches = [...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  for (const m of matches) {
    totalBlocks++;
    const raw = m[1].trim();
    if (!raw) {
      console.error(`Empty JSON-LD block in ${path.relative(DIST_DIR, file)}`);
      errors++;
      continue;
    }
    try {
      JSON.parse(raw);
    } catch (err) {
      console.error(`Invalid JSON-LD in ${path.relative(DIST_DIR, file)}: ${err.message}`);
      errors++;
    }
  }
}

console.log(`Checked ${totalBlocks} JSON-LD blocks across ${files.length} HTML files. Errors: ${errors}`);
if (errors > 0) process.exit(1);
