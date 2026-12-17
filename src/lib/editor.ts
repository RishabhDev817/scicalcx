import { EditorState, Compartment } from '@codemirror/state';
import { EditorView, keymap, lineNumbers, highlightActiveLine, highlightActiveLineGutter } from '@codemirror/view';
import { defaultKeymap, history, historyKeymap, indentWithTab } from '@codemirror/commands';
import { bracketMatching, indentOnInput, syntaxHighlighting, HighlightStyle } from '@codemirror/language';
import { tags } from '@lezer/highlight';

const PAIRS: Record<string, string> = { '(': ')', '[': ']', '{': '}', '"': '"', "'": "'" };

const autoClosePairs = EditorView.inputHandler.of((view, from, to, text) => {
  if (from !== to || text.length !== 1) return false;
  const close = PAIRS[text];
  if (!close) return false;
  const nextChar = view.state.doc.sliceString(to, to + 1);
  if ((text === '"' || text === "'") && nextChar === text) {
    view.dispatch({ selection: { anchor: to + 1 } });
    return true;
  }
  view.dispatch({
    changes: { from, to, insert: text + close },
    selection: { anchor: from + 1 },
  });
  return true;
});

async function loadLangExtension(lang: 'python' | 'c' | 'cpp') {
  if (lang === 'python') {
    const { python } = await import('@codemirror/lang-python');
    return python();
  }
  const { cpp } = await import('@codemirror/lang-cpp');
  return cpp();
}

export interface CodeEditorWrapper {
  getValue(): string;
  setValue(text: string): void;
  setLanguage(lang: 'python' | 'c' | 'cpp'): void;
  setFontSize(px: number): void;
  applyTheme(): void;
  focus(): void;
  isCodeMirror: boolean;
}

function readThemeVars() {
  const s = getComputedStyle(document.documentElement);
  return {
    bg: s.getPropertyValue('--color-brand-black').trim() || '#0f1319',
    text: s.getPropertyValue('--color-brand-text').trim() || '#e6eaf0',
    blue: s.getPropertyValue('--color-brand-blue').trim() || '#6aa8f7',
    orange: s.getPropertyValue('--color-brand-orange').trim() || '#f0801f',
    green: s.getPropertyValue('--color-brand-green').trim() || '#59d499',
    dim: s.getPropertyValue('--color-brand-text-dim').trim() || '#8d99ab',
    border: s.getPropertyValue('--color-brand-border').trim() || '#2a3140',
    hover: s.getPropertyValue('--color-brand-gray-light').trim() || '#1b212b',
  };
}

function buildThemeExtension(fontPx: number) {
  const c = readThemeVars();
  const isLight = document.documentElement.classList.contains('light');
  const cmTheme = EditorView.theme(
    {
      '&': {
        backgroundColor: c.bg,
        color: c.text,
        height: '100%',
        fontSize: `${fontPx}px`,
        fontFamily: 'var(--font-mono), ui-monospace, SFMono-Regular, monospace',
      },
      '.cm-scroller': {
        overflow: 'auto',
        lineHeight: '1.5',
      },
      '.cm-content': {
        caretColor: c.blue,
        padding: '10px 0',
      },
      '.cm-gutters': {
        backgroundColor: c.bg,
        color: c.dim,
        borderRight: `1px solid ${c.border}`,
      },
      '.cm-activeLine': {
        backgroundColor: isLight ? 'rgba(26, 102, 209, 0.06)' : 'rgba(106, 168, 247, 0.07)',
      },
      '.cm-activeLineGutter': {
        backgroundColor: isLight ? 'rgba(26, 102, 209, 0.08)' : 'rgba(106, 168, 247, 0.09)',
        color: c.text,
      },
      '.cm-selectionMatch': {
        backgroundColor: isLight ? 'rgba(26, 102, 209, 0.14)' : 'rgba(106, 168, 247, 0.18)',
      },
      '&.cm-focused .cm-cursor': {
        borderLeftColor: c.blue,
      },
    },
    { dark: !isLight }
  );

  const highlight = HighlightStyle.define([
    { tag: [tags.keyword, tags.operatorKeyword, tags.controlKeyword], color: c.blue },
    { tag: [tags.string, tags.special(tags.string)], color: c.green },
    { tag: [tags.number, tags.bool, tags.atom], color: c.orange },
    { tag: [tags.function(tags.variableName), tags.function(tags.propertyName)], color: c.blue },
    { tag: [tags.comment, tags.lineComment, tags.blockComment], color: c.dim, fontStyle: 'italic' },
    { tag: [tags.typeName, tags.className], color: c.orange },
  ]);

  return [cmTheme, syntaxHighlighting(highlight)];
}

export function createCodeMirrorEditor(opts: {
  container: HTMLElement;
  initialValue: string;
  language: 'python' | 'c' | 'cpp';
  fontSize: number;
  onChange: (value: string) => void;
  onRun: () => void;
}): CodeEditorWrapper {
  let currentFont = opts.fontSize;
  const langComp = new Compartment();
  const themeComp = new Compartment();

  const state = EditorState.create({
    doc: opts.initialValue,
    extensions: [
      lineNumbers(),
      highlightActiveLine(),
      highlightActiveLineGutter(),
      history(),
      indentOnInput(),
      bracketMatching(),
      autoClosePairs,
      langComp.of([]),
      themeComp.of(buildThemeExtension(currentFont)),
      keymap.of([
        {
          key: 'Mod-Enter',
          run: () => {
            opts.onRun();
            return true;
          },
        },
        indentWithTab,
        ...defaultKeymap,
        ...historyKeymap,
      ]),
      EditorView.updateListener.of((u) => {
        if (u.docChanged) {
          opts.onChange(u.state.doc.toString());
        }
      }),
    ],
  });

  const view = new EditorView({
    state,
    parent: opts.container,
  });

  let activeLang = opts.language;
  loadLangExtension(opts.language).then((ext) => {
    if (activeLang === opts.language) {
      view.dispatch({ effects: langComp.reconfigure(ext) });
    }
  });

  return {
    isCodeMirror: true,
    getValue() {
      return view.state.doc.toString();
    },
    setValue(text: string) {
      const current = view.state.doc.toString();
      if (current === text) return;
      view.dispatch({
        changes: { from: 0, to: current.length, insert: text },
      });
    },
    setLanguage(lang: 'python' | 'c' | 'cpp') {
      activeLang = lang;
      loadLangExtension(lang).then((ext) => {
        if (activeLang === lang) {
          view.dispatch({ effects: langComp.reconfigure(ext) });
        }
      });
    },
    setFontSize(px: number) {
      currentFont = px;
      view.dispatch({
        effects: themeComp.reconfigure(buildThemeExtension(currentFont)),
      });
    },
    applyTheme() {
      view.dispatch({
        effects: themeComp.reconfigure(buildThemeExtension(currentFont)),
      });
    },
    focus() {
      view.focus();
    },
  };
}
