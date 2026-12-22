// To add a language with its own digits, add one line here: ar: { locale: 'ar-EG', nativeNu: 'arab' }, hi: { locale: 'hi-IN', nativeNu: 'deva' }, bn: 'beng', fa: 'arabext', th: 'thai'.
export const LOCALES: Record<string, { locale: string; nativeNu?: string }> = {
  en: { locale: 'en-US' },
  es: { locale: 'es-ES' },
  fr: { locale: 'fr-FR' },
  de: { locale: 'de-DE' },
  ja: { locale: 'ja-JP', nativeNu: 'hanidec' },
  nl: { locale: 'nl-NL' },
  pt: { locale: 'pt-BR' },
  ko: { locale: 'ko-KR' },
  it: { locale: 'it-IT' },
};

const COMMA_DECIMAL_LANGS = new Set(['es', 'fr', 'de', 'nl', 'pt', 'it']);

const DIGIT_BLOCK_ZEROS = [
  0xff10, // Full-width ０-９
  0x0660, // Arabic-Indic ٠-٩
  0x06f0, // Persian ۰-۹
  0x0966, // Devanagari ०-९
  0x09e6, // Bengali ০-৯
  0x0e50, // Thai ๐-๙
];

const KANJI_DIGITS = '〇一二三四五六七八九';

function normalizeDigits(input: string): string {
  let out = '';
  for (const ch of input) {
    const cp = ch.codePointAt(0)!;
    let replaced: string | null = null;
    for (const zero of DIGIT_BLOCK_ZEROS) {
      if (cp >= zero && cp <= zero + 9) {
        replaced = String(cp - zero);
        break;
      }
    }
    if (replaced === null) {
      const kanjiIdx = KANJI_DIGITS.indexOf(ch);
      if (kanjiIdx !== -1) {
        replaced = String(kanjiIdx);
      }
    }
    out += replaced ?? ch;
  }
  return out;
}

/**
 * Format a number for display in the target language, optionally using native digits.
 */
export function formatNumber(value: number, lang: string, opts?: { native?: boolean }): string {
  if (!Number.isFinite(value)) return '—';
  const cfg = LOCALES[lang] ?? LOCALES.en;
  const tag = opts?.native && cfg.nativeNu ? `${cfg.locale}-u-nu-${cfg.nativeNu}` : cfg.locale;
  return new Intl.NumberFormat(tag, { maximumSignificantDigits: 10 }).format(value);
}

/**
 * Format a large number (>= 10,000) in a compact spoken-style form for the target language.
 */
export function formatReadable(value: number, lang: string): string {
  if (!Number.isFinite(value) || Math.abs(value) < 10000) return '';
  const cfg = LOCALES[lang] ?? LOCALES.en;
  return new Intl.NumberFormat(cfg.locale, {
    notation: 'compact',
    compactDisplay: 'long',
    maximumFractionDigits: 2,
  }).format(value);
}

/**
 * Parse a user-entered number string with locale-aware separators and non-Western digits.
 */
export function parseLocalizedNumber(text: string, lang: string): number {
  if (typeof text !== 'string') return NaN;
  const trimmed = text.trim();
  if (trimmed === '') return NaN;

  // Step a: normalize digits from any supported writing system to ASCII 0-9
  let s = normalizeDigits(trimmed);

  // Step b: normalize symbols and strip spaces/NBSP/narrow NBSP
  s = s
    .replace(/[．。]/g, '.')
    .replace(/[，、]/g, ',')
    .replace(/\u2212/g, '-')
    .replace(/[\s\u00A0\u202F]/g, '');

  // Step c: normalize decimal and grouping separators
  if (COMMA_DECIMAL_LANGS.has(lang)) {
    if (s.includes(',')) {
      s = s.replace(/\./g, '').replace(/,/g, '.');
    } else {
      const dotCount = (s.match(/\./g) || []).length;
      if (dotCount === 1 && !/\.\d{3}$/.test(s)) {
        // Single dot not followed by exactly 3 digits: treat as decimal point
      } else {
        s = s.replace(/\./g, '');
      }
    }
  } else {
    s = s.replace(/,/g, '');
  }

  // Step d: validate strict numeric pattern
  if (!/^-?(?:\d+(?:\.\d+)?|\.\d+)$/.test(s)) {
    return NaN;
  }

  return Number(s);
}
