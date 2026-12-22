import { evaluate, cleanResult, type AngleMode } from './expr.ts';
import { parseSelection, suggestedPage } from './parse.ts';
import { getExtLang, getExtStrings } from './strings.ts';
import { convert, CATEGORIES, type UnitCategory } from '../../src/lib/units.ts';
import { formatNumber, parseLocalizedNumber } from '../../src/lib/numfmt.ts';
import { getRates, convertCurrency, type RateTable } from '../../src/lib/rates.ts';
import { FIAT, currencyName, currencyDigits } from '../../src/lib/currencies.ts';

const lang = getExtLang();
const s = getExtStrings(lang);

// Elements
const tabCalc = document.getElementById('tab-calc') as HTMLButtonElement;
const tabConvert = document.getElementById('tab-convert') as HTMLButtonElement;
const tabCurrency = document.getElementById('tab-currency') as HTMLButtonElement;
const panelCalc = document.getElementById('panel-calc')!;
const panelConvert = document.getElementById('panel-convert')!;
const panelCurrency = document.getElementById('panel-currency')!;

const btnAngle = document.getElementById('btn-angle') as HTMLButtonElement;
const btnCalcCopy = document.getElementById('btn-calc-copy') as HTMLButtonElement;
const calcInput = document.getElementById('calc-input') as HTMLInputElement;
const calcResult = document.getElementById('calc-result')!;
const historyList = document.getElementById('calc-history')!;
const btnClearHistory = document.getElementById('btn-clear-history') as HTMLButtonElement;

const convCat = document.getElementById('conv-cat') as HTMLSelectElement;
const convInput = document.getElementById('conv-input') as HTMLInputElement;
const convFrom = document.getElementById('conv-from') as HTMLSelectElement;
const convTo = document.getElementById('conv-to') as HTMLSelectElement;
const btnConvSwap = document.getElementById('btn-conv-swap') as HTMLButtonElement;
const convResult = document.getElementById('conv-result')!;

const curInput = document.getElementById('cur-input') as HTMLInputElement;
const curSearch = document.getElementById('cur-search') as HTMLInputElement;
const curFrom = document.getElementById('cur-from') as HTMLSelectElement;
const curTo = document.getElementById('cur-to') as HTMLSelectElement;
const btnCurSwap = document.getElementById('btn-cur-swap') as HTMLButtonElement;
const curResult = document.getElementById('cur-result')!;
const curRateLine = document.getElementById('cur-rate-line')!;
const curUpdatedLine = document.getElementById('cur-updated-line')!;

// Apply localized labels
tabCalc.textContent = s.tabCalc;
tabConvert.textContent = s.tabConvert;
tabCurrency.textContent = s.tabCurrency;
calcInput.placeholder = s.calcPlaceholder;
btnCalcCopy.textContent = s.copy;
btnClearHistory.textContent = s.clear;
document.getElementById('lbl-history')!.textContent = s.history;
const linkOpenSite = document.getElementById('link-open-site') as HTMLAnchorElement;
linkOpenSite.textContent = s.openSite;
linkOpenSite.href = suggestedPage({ kind: 'none' }, lang);
document.getElementById('link-privacy')!.textContent = s.privacy;

let activeTab: 'calc' | 'convert' | 'currency' = 'calc';
let angleMode: AngleMode = 'DEG';
let rateTable: RateTable | null = null;
type HistEntry = { expr: string; res: string };
let history: HistEntry[] = [];

function syncOpenSiteLink() {
  if (activeTab === 'calc') {
    const raw = calcInput.value.trim();
    if (!raw) {
      linkOpenSite.href = suggestedPage({ kind: 'none' }, lang);
      return;
    }
    const parsed = parseSelection(raw, lang);
    linkOpenSite.href =
      parsed.kind !== 'none'
        ? suggestedPage(parsed, lang)
        : suggestedPage({ kind: 'math', expression: raw, result: '' }, lang);
  } else if (activeTab === 'convert') {
    const val = parseLocalizedNumber(convInput.value, lang);
    if (Number.isNaN(val)) {
      linkOpenSite.href = suggestedPage({ kind: 'none' }, lang).replace(/\/$/, '/converter/');
      return;
    }
    linkOpenSite.href = suggestedPage(
      {
        kind: 'unit',
        value: val,
        from: convFrom.value,
        to: convTo.value,
        category: convCat.value,
        result: '',
      },
      lang
    );
  } else if (activeTab === 'currency') {
    const amt = parseLocalizedNumber(curInput.value, lang);
    if (Number.isNaN(amt)) {
      linkOpenSite.href = suggestedPage({ kind: 'none' }, lang).replace(/\/$/, '/converter/?cat=currency');
      return;
    }
    linkOpenSite.href = suggestedPage(
      {
        kind: 'currency',
        amount: amt,
        from: curFrom.value || 'USD',
        to: curTo.value || 'EUR',
        result: '',
      },
      lang
    );
  }
}

function switchTab(tab: 'calc' | 'convert' | 'currency') {
  activeTab = tab;
  const map = [
    { id: 'calc', btn: tabCalc, panel: panelCalc },
    { id: 'convert', btn: tabConvert, panel: panelConvert },
    { id: 'currency', btn: tabCurrency, panel: panelCurrency },
  ];
  map.forEach(({ id, btn, panel }) => {
    const active = id === tab;
    btn.setAttribute('aria-selected', String(active));
    btn.classList.toggle('active', active);
    panel.classList.toggle('hidden', !active);
  });
  if (tab === 'currency' && !rateTable) {
    loadCurrencyRates();
  }
  syncOpenSiteLink();
}

tabCalc.addEventListener('click', () => switchTab('calc'));
tabConvert.addEventListener('click', () => switchTab('convert'));
tabCurrency.addEventListener('click', () => switchTab('currency'));

// ---- Calculator ----
function renderHistory() {
  historyList.textContent = '';
  history.forEach((item) => {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'qc-history-item qc-mono';
    const eSpan = document.createElement('span');
    eSpan.textContent = item.expr;
    const rSpan = document.createElement('span');
    rSpan.textContent = item.res;
    btn.appendChild(eSpan);
    btn.appendChild(rSpan);
    btn.addEventListener('click', () => {
      calcInput.value = item.expr;
      updateCalc();
    });
    li.appendChild(btn);
    historyList.appendChild(li);
  });
}

function saveHistory(expr: string, res: string) {
  if (!expr || res === s.calcError || res === 'Error') return;
  if (history[0]?.expr === expr && history[0]?.res === res) return;
  history = [{ expr, res }, ...history].slice(0, 5);
  chrome.storage?.local?.set({ scicalcx_ext_history: history });
  renderHistory();
}

function updateCalc() {
  const raw = calcInput.value.trim();
  if (!raw) {
    calcResult.textContent = '0';
    syncOpenSiteLink();
    return;
  }
  const val = evaluate(raw, angleMode);
  if (!Number.isFinite(val)) {
    calcResult.textContent = s.calcError;
  } else {
    calcResult.textContent = cleanResult(val);
  }
  syncOpenSiteLink();
}

calcInput.addEventListener('input', updateCalc);
calcInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    updateCalc();
    saveHistory(calcInput.value.trim(), calcResult.textContent || '');
  }
});

btnAngle.addEventListener('click', () => {
  angleMode = angleMode === 'DEG' ? 'RAD' : 'DEG';
  btnAngle.textContent = angleMode;
  updateCalc();
});

btnCalcCopy.addEventListener('click', async () => {
  const text = calcResult.textContent || '';
  if (!text || text === s.calcError) return;
  try {
    await navigator.clipboard.writeText(text);
    saveHistory(calcInput.value.trim(), text);
    btnCalcCopy.textContent = s.copied;
    setTimeout(() => {
      btnCalcCopy.textContent = s.copy;
    }, 1200);
  } catch {}
});

btnClearHistory.addEventListener('click', () => {
  history = [];
  chrome.storage?.local?.set({ scicalcx_ext_history: [] });
  renderHistory();
});

// ---- Converter ----
function populateConvCategories() {
  convCat.textContent = '';
  (Object.keys(CATEGORIES) as UnitCategory[]).forEach((cat) => {
    const opt = document.createElement('option');
    opt.value = cat;
    opt.textContent = cat.charAt(0).toUpperCase() + cat.slice(1);
    convCat.appendChild(opt);
  });
}

function populateConvUnits(cat: UnitCategory) {
  const units = CATEGORIES[cat] || [];
  convFrom.textContent = '';
  convTo.textContent = '';
  units.forEach((u) => {
    const o1 = document.createElement('option');
    o1.value = u;
    o1.textContent = u;
    const o2 = document.createElement('option');
    o2.value = u;
    o2.textContent = u;
    convFrom.appendChild(o1);
    convTo.appendChild(o2);
  });
  if (units.length > 1) convTo.selectedIndex = 1;
}

function updateConvert() {
  const val = parseLocalizedNumber(convInput.value, lang);
  if (Number.isNaN(val)) {
    convResult.textContent = '—';
    syncOpenSiteLink();
    return;
  }
  const out = convert(val, convFrom.value, convTo.value, convCat.value as UnitCategory);
  convResult.textContent = Number.isFinite(out) ? `${formatNumber(out, lang)} ${convTo.value}` : '—';
  syncOpenSiteLink();
}

convCat.addEventListener('change', () => {
  populateConvUnits(convCat.value as UnitCategory);
  updateConvert();
});
convInput.addEventListener('input', updateConvert);
convFrom.addEventListener('change', updateConvert);
convTo.addEventListener('change', updateConvert);
btnConvSwap.addEventListener('click', () => {
  const tmp = convFrom.value;
  convFrom.value = convTo.value;
  convTo.value = tmp;
  updateConvert();
});

populateConvCategories();
populateConvUnits('length');
updateConvert();

// ---- Currency ----
function populateCurrencySelects(filter = '') {
  if (!rateTable) return;
  const q = filter.trim().toLowerCase();
  const prevFrom = curFrom.value || 'USD';
  const prevTo = curTo.value || 'EUR';
  const codes = FIAT.filter((c) => rateTable!.rates[c]).filter(
    (c) => !q || c.toLowerCase().includes(q) || currencyName(c, lang).toLowerCase().includes(q)
  );
  curFrom.textContent = '';
  curTo.textContent = '';
  codes.forEach((c) => {
    const label = `${c} — ${currencyName(c, lang)}`;
    const o1 = document.createElement('option');
    o1.value = c;
    o1.textContent = label;
    const o2 = document.createElement('option');
    o2.value = c;
    o2.textContent = label;
    curFrom.appendChild(o1);
    curTo.appendChild(o2);
  });
  if (codes.includes(prevFrom)) curFrom.value = prevFrom;
  if (codes.includes(prevTo)) curTo.value = prevTo;
}

function updateCurrency() {
  if (!rateTable) return;
  const amt = parseLocalizedNumber(curInput.value, lang);
  if (Number.isNaN(amt)) {
    curResult.textContent = '—';
    syncOpenSiteLink();
    return;
  }
  const from = curFrom.value;
  const to = curTo.value;
  const out = convertCurrency(amt, from, to, rateTable);
  if (!Number.isFinite(out)) {
    curResult.textContent = '—';
    return;
  }
  const digits = Math.abs(out) < 1 && currencyDigits(to) === 2 ? 4 : currencyDigits(to);
  curResult.textContent = `${out.toFixed(digits)} ${to}`;
  const unitRate = convertCurrency(1, from, to, rateTable);
  curRateLine.textContent = Number.isFinite(unitRate) ? `1 ${from} = ${unitRate.toFixed(4)} ${to}` : '';
  syncOpenSiteLink();
}

async function loadCurrencyRates() {
  rateTable = await getRates();
  populateCurrencySelects(curSearch.value);
  updateCurrency();
  if (rateTable.source === 'builtin') {
    curUpdatedLine.textContent = s.ratesUnavailable;
  } else {
    curUpdatedLine.textContent = `${s.updated}: ${new Date(rateTable.updatedAt).toLocaleString()}`;
  }
}

curInput.addEventListener('input', updateCurrency);
curSearch.addEventListener('input', () => populateCurrencySelects(curSearch.value));
curFrom.addEventListener('change', updateCurrency);
curTo.addEventListener('change', updateCurrency);
btnCurSwap.addEventListener('click', () => {
  const tmp = curFrom.value;
  curFrom.value = curTo.value;
  curTo.value = tmp;
  updateCurrency();
});

// ---- Init History & Alt+S Active Selection ----
chrome.storage?.local?.get(['scicalcx_ext_history'], (data) => {
  if (Array.isArray(data?.scicalcx_ext_history)) {
    history = data.scicalcx_ext_history;
    renderHistory();
  }
});

(async function checkSelectionOnOpen() {
  try {
    const tabs = await chrome.tabs?.query?.({ active: true, currentWindow: true });
    const tabId = tabs?.[0]?.id;
    if (!tabId || !chrome.scripting) return;
    const res = await chrome.scripting.executeScript({
      target: { tabId },
      func: () => window.getSelection()?.toString() || '',
    });
    const sel = (res?.[0]?.result || '').trim();
    if (!sel) return;
    const parsed = parseSelection(sel, lang);
    if (parsed.kind === 'math') {
      switchTab('calc');
      calcInput.value = parsed.expression;
      updateCalc();
      saveHistory(parsed.expression, parsed.result);
    } else if (parsed.kind === 'unit') {
      switchTab('convert');
      convCat.value = parsed.category;
      populateConvUnits(parsed.category as UnitCategory);
      convFrom.value = parsed.from;
      convTo.value = parsed.to;
      convInput.value = String(parsed.value);
      updateConvert();
    } else if (parsed.kind === 'calculus' || parsed.kind === 'graphing') {
      switchTab('calc');
      calcInput.value = parsed.expression;
      updateCalc();
      linkOpenSite.href = suggestedPage(parsed, lang);
    } else if (parsed.kind === 'matrix') {
      linkOpenSite.href = suggestedPage(parsed, lang);
    } else if (parsed.kind === 'currency') {
      switchTab('currency');
      await loadCurrencyRates();
      curFrom.value = parsed.from;
      curTo.value = parsed.to;
      curInput.value = String(parsed.amount);
      updateCurrency();
    }
  } catch {
    // Restricted pages (chrome://, about:, etc.) cannot be scripted; ignore safely.
  }
})();
