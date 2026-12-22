import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { execFileSync } from 'node:child_process';
import * as esbuild from 'esbuild';

const args = new Set(process.argv.slice(2));
const isFirefox = args.has('--firefox');
const makeZip = args.has('--zip');

const ROOT = process.cwd();
const EXT_DIR = path.join(ROOT, 'extension');

// Minimal pure-Node PNG encoder for brand-blue icon with white "=" mark
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (c & 1 ? 0xedb88320 : 0);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const t = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.concat([t, data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(crcBuf), 0);
  return Buffer.concat([len, t, data, crc]);
}

function generateIconPng(size) {
  const raw = Buffer.alloc((size * 4 + 1) * size);
  const rCorner = size * 0.2;
  for (let y = 0; y < size; y++) {
    const rowStart = y * (size * 4 + 1);
    raw[rowStart] = 0; // filter none
    for (let x = 0; x < size; x++) {
      const px = rowStart + 1 + x * 4;
      // Check rounded rect mask
      const dx = Math.max(rCorner - x, 0, x - (size - 1 - rCorner));
      const dy = Math.max(rCorner - y, 0, y - (size - 1 - rCorner));
      const inside = dx * dx + dy * dy <= rCorner * rCorner;
      if (!inside) {
        raw[px] = 0; raw[px + 1] = 0; raw[px + 2] = 0; raw[px + 3] = 0;
        continue;
      }
      // White "=" bars in center
      const inBarX = x >= size * 0.25 && x <= size * 0.75;
      const inTopBar = y >= size * 0.34 && y <= size * 0.44;
      const inBotBar = y >= size * 0.56 && y <= size * 0.66;
      if (inBarX && (inTopBar || inBotBar)) {
        raw[px] = 255; raw[px + 1] = 255; raw[px + 2] = 255; raw[px + 3] = 255;
      } else {
        // Brand blue #1a66d1
        raw[px] = 26; raw[px + 1] = 102; raw[px + 2] = 209; raw[px + 3] = 255;
      }
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  const idat = zlib.deflateSync(raw);
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', idat),
    pngChunk('IEND', Buffer.alloc(0)),
  ]);
}

function buildManifest(target) {
  const base = {
    manifest_version: 3,
    name: 'SciCalcX Quick Calc',
    description:
      'Instant math, unit, and currency calculator in your toolbar or right-click menu. Works offline with zero tracking.',
    version: '1.0.0',
    default_locale: 'en',
    permissions: ['contextMenus', 'activeTab', 'scripting', 'storage'],
    icons: {
      '16': 'icons/icon16.png',
      '32': 'icons/icon32.png',
      '48': 'icons/icon48.png',
      '128': 'icons/icon128.png',
    },
    action: {
      default_popup: 'popup.html',
      default_title: 'SciCalcX Quick Calc',
      default_icon: {
        '16': 'icons/icon16.png',
        '32': 'icons/icon32.png',
        '48': 'icons/icon48.png',
        '128': 'icons/icon128.png',
      },
    },
    commands: {
      _execute_action: {
        suggested_key: { default: 'Alt+S' },
        description: 'Open Quick Calc',
      },
    },
  };

  if (target === 'firefox') {
    return {
      ...base,
      background: { scripts: ['background.js'] },
      browser_specific_settings: {
        gecko: {
          id: 'quickcalc@scicalcx.com',
        },
      },
    };
  }
  return {
    ...base,
    background: { service_worker: 'background.js' },
  };
}

async function buildTarget(target) {
  const outDir = path.join(EXT_DIR, target === 'firefox' ? 'dist-firefox' : 'dist-chrome');
  fs.rmSync(outDir, { recursive: true, force: true });
  fs.mkdirSync(path.join(outDir, 'icons'), { recursive: true });
  fs.mkdirSync(path.join(outDir, '_locales', 'en'), { recursive: true });

  await esbuild.build({
    entryPoints: [
      path.join(EXT_DIR, 'src', 'popup.ts'),
      path.join(EXT_DIR, 'src', 'background.ts'),
      path.join(EXT_DIR, 'src', 'content.ts'),
    ],
    bundle: true,
    format: 'iife',
    platform: 'browser',
    target: 'es2022',
    minify: true,
    outdir: outDir,
  });

  for (const size of [16, 32, 48, 128]) {
    fs.writeFileSync(path.join(outDir, 'icons', `icon${size}.png`), generateIconPng(size));
  }

  fs.copyFileSync(path.join(EXT_DIR, 'popup.html'), path.join(outDir, 'popup.html'));
  fs.copyFileSync(path.join(EXT_DIR, 'popup.css'), path.join(outDir, 'popup.css'));
  fs.copyFileSync(
    path.join(EXT_DIR, '_locales', 'en', 'messages.json'),
    path.join(outDir, '_locales', 'en', 'messages.json')
  );
  fs.writeFileSync(
    path.join(outDir, 'manifest.json'),
    JSON.stringify(buildManifest(target), null, 2),
    'utf8'
  );
  console.log(`Built extension (${target}) -> ${path.relative(ROOT, outDir)}`);
  return outDir;
}

function zipFolder(srcDir, zipPath) {
  if (fs.existsSync(zipPath)) fs.unlinkSync(zipPath);
  if (process.platform === 'win32') {
    execFileSync(
      'powershell.exe',
      [
        '-NoProfile',
        '-Command',
        `$ProgressPreference = 'SilentlyContinue'; Compress-Archive -Path "${path.join(srcDir, '*')}" -DestinationPath "${zipPath}" -Force`,
      ],
      { stdio: 'inherit' }
    );
  } else {
    execFileSync('zip', ['-r', zipPath, '.'], { cwd: srcDir, stdio: 'inherit' });
  }
  console.log(`Packaged ${path.relative(ROOT, zipPath)}`);
}

if (makeZip) {
  const chromeDir = await buildTarget('chrome');
  const firefoxDir = await buildTarget('firefox');
  zipFolder(chromeDir, path.join(EXT_DIR, 'quickcalc-edge-chrome.zip'));
  zipFolder(firefoxDir, path.join(EXT_DIR, 'quickcalc-firefox.zip'));
} else {
  await buildTarget(isFirefox ? 'firefox' : 'chrome');
}
