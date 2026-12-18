// Tell IndexNow (Bing, Yandex, Seznam, Naver) about every URL in the built sitemap.
// Run after deploy. The key file public/90177a65cb724859826c1868d8529026.txt must be live first.
import { readFileSync } from 'node:fs';

const KEY = '90177a65cb724859826c1868d8529026';
const HOST = 'scicalcx.com';
const urls = [...readFileSync(new URL('../dist/sitemap-0.xml', import.meta.url), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls }),
});
console.log(`IndexNow: submitted ${urls.length} URLs -> HTTP ${res.status}`);
if (!res.ok && res.status !== 202) process.exit(1);
