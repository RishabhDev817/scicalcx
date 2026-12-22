import { LOCALES } from './numfmt.ts';

export const FIAT: string[] = [
  'AED', 'AFN', 'ALL', 'AMD', 'ANG', 'AOA', 'ARS', 'AUD', 'AWG', 'AZN',
  'BAM', 'BBD', 'BDT', 'BGN', 'BHD', 'BIF', 'BMD', 'BND', 'BOB', 'BRL',
  'BSD', 'BTN', 'BWP', 'BYN', 'BZD', 'CAD', 'CDF', 'CHF', 'CLP', 'CNY',
  'COP', 'CRC', 'CUP', 'CVE', 'CZK', 'DJF', 'DKK', 'DOP', 'DZD', 'EGP',
  'ERN', 'ETB', 'EUR', 'FJD', 'FKP', 'GBP', 'GEL', 'GHS', 'GIP', 'GMD',
  'GNF', 'GTQ', 'GYD', 'HKD', 'HNL', 'HRK', 'HTG', 'HUF', 'IDR', 'ILS',
  'INR', 'IQD', 'IRR', 'ISK', 'JMD', 'JOD', 'JPY', 'KES', 'KGS', 'KHR',
  'KMF', 'KRW', 'KWD', 'KYD', 'KZT', 'LAK', 'LBP', 'LKR', 'LRD', 'LSL',
  'LYD', 'MAD', 'MDL', 'MGA', 'MKD', 'MMK', 'MNT', 'MOP', 'MRU', 'MUR',
  'MVR', 'MWK', 'MXN', 'MYR', 'MZN', 'NAD', 'NGN', 'NIO', 'NOK', 'NPR',
  'NZD', 'OMR', 'PAB', 'PEN', 'PGK', 'PHP', 'PKR', 'PLN', 'PYG', 'QAR',
  'RON', 'RSD', 'RUB', 'RWF', 'SAR', 'SBD', 'SCR', 'SDG', 'SEK', 'SGD',
  'SHP', 'SLE', 'SOS', 'SRD', 'SSP', 'STN', 'SVC', 'SYP', 'SZL', 'THB',
  'TJS', 'TMT', 'TND', 'TOP', 'TRY', 'TTD', 'TWD', 'TZS', 'UAH', 'UGX',
  'USD', 'UYU', 'UZS', 'VES', 'VND', 'VUV', 'WST', 'XAF', 'XCD', 'XOF',
  'XPF', 'YER', 'ZAR', 'ZMW',
];

export const FIAT_SET = new Set<string>(FIAT);

export const POPULAR = ['USD', 'EUR', 'GBP', 'JPY', 'INR', 'AUD', 'CAD', 'CHF', 'CNY', 'KRW'];

const FLAG_COUNTRY: Record<string, string> = {
  USD: 'US',
  EUR: 'EU',
  GBP: 'GB',
  JPY: 'JP',
  INR: 'IN',
  AUD: 'AU',
  CAD: 'CA',
  CHF: 'CH',
  CNY: 'CN',
  KRW: 'KR',
  BRL: 'BR',
  MXN: 'MX',
  SGD: 'SG',
  HKD: 'HK',
  NZD: 'NZ',
  SEK: 'SE',
  NOK: 'NO',
  DKK: 'DK',
  PLN: 'PL',
  ZAR: 'ZA',
  AED: 'AE',
  SAR: 'SA',
  TRY: 'TR',
  RUB: 'RU',
  THB: 'TH',
  IDR: 'ID',
  MYR: 'MY',
  PHP: 'PH',
  VND: 'VN',
  EGP: 'EG',
};

function toFlagEmoji(country: string): string {
  return Array.from(country)
    .map((ch) => String.fromCodePoint(0x1f1e6 + ch.charCodeAt(0) - 65))
    .join('');
}

export function flag(code: string): string {
  const country = FLAG_COUNTRY[code];
  return country ? toFlagEmoji(country) : '';
}

export function currencyName(code: string, lang: string): string {
  const locale = (LOCALES[lang] ?? LOCALES.en).locale;
  try {
    const dn = new Intl.DisplayNames([locale], { type: 'currency' });
    return dn.of(code) || code;
  } catch {
    return code;
  }
}

export function currencyDigits(code: string): number {
  try {
    const opts = new Intl.NumberFormat('en-US', { style: 'currency', currency: code }).resolvedOptions();
    return opts.maximumFractionDigits ?? 2;
  } catch {
    return 2;
  }
}

export function defaultCurrencyPair(lang: string, browserLang?: string): [string, string] {
  if (lang === 'en') {
    if (browserLang && browserLang.toLowerCase().startsWith('en-in')) {
      return ['INR', 'USD'];
    }
    return ['USD', 'EUR'];
  }
  switch (lang) {
    case 'ja':
      return ['JPY', 'USD'];
    case 'pt':
      return ['BRL', 'USD'];
    case 'ko':
      return ['KRW', 'USD'];
    case 'es':
    case 'fr':
    case 'de':
    case 'nl':
    case 'it':
      return ['EUR', 'USD'];
    default:
      return ['USD', 'EUR'];
  }
}
