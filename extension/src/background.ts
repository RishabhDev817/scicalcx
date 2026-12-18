import { parseSelection, suggestedPage } from './parse.ts';
import { getExtLang, getExtStrings } from './strings.ts';
import { showSciCalcXBubble, type BubblePayload } from './content.ts';

const MENU_ID = 'scicalcx-quick-calc';

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: MENU_ID,
    title: 'Calculate with SciCalcX',
    contexts: ['selection'],
  });
});

chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  if (info.menuItemId !== MENU_ID || !tab?.id) return;
  const selection = info.selectionText || '';
  const lang = getExtLang();
  const s = getExtStrings(lang);
  const parsed = parseSelection(selection, lang);

  const siteUrl = suggestedPage(parsed, lang);
  let payload: BubblePayload;
  if (parsed.kind === 'math') {
    payload = {
      title: 'SciCalcX',
      expr: parsed.expression,
      result: parsed.result,
      siteUrl,
      openLabel: s.openSite,
      copyLabel: s.copy,
      copiedLabel: s.copied,
      notFound: false,
    };
  } else if (parsed.kind === 'calculus' || parsed.kind === 'graphing') {
    payload = {
      title: 'SciCalcX',
      expr: parsed.expression,
      result: parsed.kind === 'calculus' ? 'Calculus' : 'Graph',
      siteUrl,
      openLabel: s.openSite,
      copyLabel: s.copy,
      copiedLabel: s.copied,
      notFound: false,
    };
  } else if (parsed.kind === 'matrix') {
    payload = {
      title: 'SciCalcX',
      expr: parsed.data,
      result: 'Matrix',
      siteUrl,
      openLabel: s.openSite,
      copyLabel: s.copy,
      copiedLabel: s.copied,
      notFound: false,
    };
  } else if (parsed.kind === 'unit') {
    payload = {
      title: 'SciCalcX',
      expr: `${parsed.value} ${parsed.from} → ${parsed.to}`,
      result: parsed.result,
      siteUrl,
      openLabel: s.openSite,
      copyLabel: s.copy,
      copiedLabel: s.copied,
      notFound: false,
    };
  } else if (parsed.kind === 'currency') {
    payload = {
      title: 'SciCalcX',
      expr: `${parsed.amount} ${parsed.from} → ${parsed.to}`,
      result: parsed.result,
      siteUrl,
      openLabel: s.openSite,
      copyLabel: s.copy,
      copiedLabel: s.copied,
      notFound: false,
    };
  } else {
    payload = {
      title: 'SciCalcX',
      expr: '',
      result: s.noCalcFound,
      siteUrl,
      openLabel: s.openSite,
      copyLabel: s.copy,
      copiedLabel: s.copied,
      notFound: true,
    };
  }

  try {
    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: showSciCalcXBubble,
      args: [payload],
    });
  } catch {
    // Restricted browser pages cannot be scripted.
  }
});
