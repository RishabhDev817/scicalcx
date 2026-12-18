export interface BubblePayload {
  title: string;
  expr: string;
  result: string;
  siteUrl: string;
  openLabel: string;
  copyLabel: string;
  copiedLabel: string;
  notFound: boolean;
}

export function showSciCalcXBubble(payload: BubblePayload) {
  const HOST_ID = 'scicalcx-quick-calc-bubble-host';
  const existing = document.getElementById(HOST_ID);
  if (existing) existing.remove();

  const sel = window.getSelection();
  let top = 24;
  let left = 24;
  if (sel && sel.rangeCount > 0) {
    const rect = sel.getRangeAt(0).getBoundingClientRect();
    if (rect.width > 0 || rect.height > 0) {
      top = Math.min(window.innerHeight - 160, Math.max(12, rect.bottom + 8));
      left = Math.min(window.innerWidth - 296, Math.max(12, rect.left));
    }
  }

  const host = document.createElement('div');
  host.id = HOST_ID;
  host.style.position = 'fixed';
  host.style.top = `${top}px`;
  host.style.left = `${left}px`;
  host.style.zIndex = '2147483647';

  const shadow = host.attachShadow({ mode: 'open' });
  const style = document.createElement('style');
  style.textContent = `
    .card {
      max-width: 280px;
      width: max-content;
      min-width: 200px;
      background: #0f1319;
      color: #e6eaf0;
      border: 1px solid #2a3140;
      border-radius: 12px;
      padding: 12px;
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45);
      font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
      font-size: 14px;
      line-height: 1.4;
    }
    @media (prefers-color-scheme: light) {
      .card {
        background: #faf8f5;
        color: #1f2430;
        border-color: #d9d3c7;
      }
      .expr { color: #4a5160; }
      .btn { background: #ece8e0; color: #1f2430; border-color: #d9d3c7; }
    }
    .expr {
      font-family: ui-monospace, monospace;
      font-size: 12px;
      color: #b4bfce;
      word-break: break-word;
      margin-bottom: 4px;
    }
    .res {
      font-family: ui-monospace, monospace;
      font-size: 20px;
      font-weight: 700;
      color: #6aa8f7;
      word-break: break-word;
      margin-bottom: 10px;
    }
    .actions {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    .btn {
      border: 1px solid #2a3140;
      background: #1b212b;
      color: #e6eaf0;
      border-radius: 6px;
      padding: 4px 10px;
      font-size: 13px;
      cursor: pointer;
    }
    .link {
      color: #6aa8f7;
      font-size: 13px;
      text-decoration: none;
    }
    .link:hover { text-decoration: underline; }
  `;

  const card = document.createElement('div');
  card.className = 'card';

  if (payload.expr) {
    const exprEl = document.createElement('div');
    exprEl.className = 'expr';
    exprEl.textContent = payload.expr;
    card.appendChild(exprEl);
  }

  const resEl = document.createElement('div');
  resEl.className = 'res';
  resEl.textContent = payload.result;
  card.appendChild(resEl);

  const actions = document.createElement('div');
  actions.className = 'actions';

  if (!payload.notFound) {
    const copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'btn';
    copyBtn.textContent = payload.copyLabel;
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(payload.result);
        copyBtn.textContent = payload.copiedLabel;
      } catch {}
    });
    actions.appendChild(copyBtn);
  }

  const link = document.createElement('a');
  link.className = 'link';
  link.href = payload.siteUrl;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.textContent = payload.openLabel;
  actions.appendChild(link);

  card.appendChild(actions);
  shadow.appendChild(style);
  shadow.appendChild(card);
  document.documentElement.appendChild(host);

  let timer: ReturnType<typeof setTimeout> | null = null;
  const cleanup = () => {
    if (timer) clearTimeout(timer);
    document.removeEventListener('keydown', onKey);
    document.removeEventListener('mousedown', onOutside);
    window.removeEventListener('scroll', onScroll, true);
    host.remove();
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape') cleanup();
  };
  const onOutside = (e: MouseEvent) => {
    if (e.target !== host && !host.contains(e.target as Node)) cleanup();
  };
  const onScroll = () => cleanup();

  document.addEventListener('keydown', onKey);
  document.addEventListener('mousedown', onOutside);
  window.addEventListener('scroll', onScroll, true);
  timer = setTimeout(cleanup, 8000);
}
