// Tell IndexNow (Bing, Yandex, Seznam, Naver) about every URL in the built sitemap.
// Run after deploy. The key file public/c573636eb0aa407cd6a698341b5ece0a.txt must be live first.
import { readFileSync } from 'node:fs';

const KEY = 'c573636eb0aa407cd6a698341b5ece0a';
const HOST = 'scicalcx.com';
const urls = [...readFileSync(new URL('../dist/sitemap-0.xml', import.meta.url), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

// IndexNow checks the key file right away; a cached 404 just after deploy gets the key rejected.
const keyUrl = `https://${HOST}/${KEY}.txt`;
for (let i = 0; ; i++) {
  const r = await fetch(keyUrl).catch(() => null);
  if (r?.ok && (await r.text()).trim() === KEY) break;
  if (i === 12) throw new Error(`IndexNow key file not live at ${keyUrl}`);
  await new Promise((done) => setTimeout(done, 5000));
}
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls }),
});
console.log(`IndexNow: submitted ${urls.length} URLs -> HTTP ${res.status}`);
if (!res.ok && res.status !== 202) process.exit(1);
