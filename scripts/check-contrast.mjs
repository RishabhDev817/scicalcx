import fs from 'node:fs';
import path from 'node:path';

const cssPath = path.resolve(process.cwd(), 'src/styles/global.css');
const css = fs.readFileSync(cssPath, 'utf8');

function extractVars(block) {
  const vars = {};
  for (const match of block.matchAll(/--color-brand-([a-z-]+)\s*:\s*(#[0-9a-fA-F]{6})\s*;/g)) {
    vars[match[1]] = match[2].toLowerCase();
  }
  return vars;
}

const darkMatch = css.match(/@theme\s*\{([\s\S]*?)\}/);
const lightMatch = css.match(/html\.light\s*\{([\s\S]*?)\}/);

if (!darkMatch || !lightMatch) {
  console.error('Could not parse @theme or html.light blocks from src/styles/global.css');
  process.exit(1);
}

const themes = {
  dark: extractVars(darkMatch[1]),
  light: extractVars(lightMatch[1]),
};

function hexToRgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function relativeLuminance(hex) {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(hex1, hex2) {
  const l1 = relativeLuminance(hex1);
  const l2 = relativeLuminance(hex2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

const pairs = [
  ['text on black', 'text', 'black'],
  ['text-muted on black', 'text-muted', 'black'],
  ['text-dim on black', 'text-dim', 'black'],
  ['text on gray-dark', 'text', 'gray-dark'],
  ['text-muted on gray-dark', 'text-muted', 'gray-dark'],
  ['blue on black', 'blue', 'black'],
  ['orange on black', 'orange', 'black'],
  ['blue-neon on surface-math', 'blue-neon', 'surface-math'],
  ['formula on surface-math', 'formula', 'surface-math'],
  ['white on blue', '#ffffff', 'blue'],
  ['white on orange', '#ffffff', 'orange'],
];

let anyFail = false;

for (const [themeName, vars] of Object.entries(themes)) {
  console.log(`\n=== ${themeName.toUpperCase()} THEME ===`);
  const btnInk = themeName === 'dark' ? vars['black'] : '#ffffff';
  const btnInkLabel = themeName === 'dark' ? 'black' : 'white';
  const themePairs = [
    ...pairs.slice(0, 9),
    [`${btnInkLabel} on blue`, btnInk, 'blue'],
    [`${btnInkLabel} on orange`, btnInk, 'orange'],
  ];
  for (const [label, fgKey, bgKey] of themePairs) {
    const fg = fgKey.startsWith('#') ? fgKey : vars[fgKey];
    const bg = bgKey.startsWith('#') ? bgKey : vars[bgKey];
    if (!fg || !bg) {
      console.error(`Missing token for ${label} in ${themeName}`);
      anyFail = true;
      continue;
    }
    const ratio = contrastRatio(fg, bg);
    const status = ratio >= 4.5 ? 'PASS' : 'FAIL';
    if (status === 'FAIL') anyFail = true;
    console.log(`${status} | ${label.padEnd(26)} | ${fg} on ${bg} | ${ratio.toFixed(2)}:1`);
  }
}

if (anyFail) {
  process.exit(1);
}
