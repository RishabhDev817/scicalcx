export type ExtLang = 'en' | 'es' | 'fr' | 'de' | 'ja' | 'nl' | 'pt' | 'ko' | 'it';

export interface ExtStrings {
  tabCalc: string;
  tabConvert: string;
  tabCurrency: string;
  calcPlaceholder: string;
  calcError: string;
  copy: string;
  copied: string;
  clear: string;
  history: string;
  swap: string;
  from: string;
  to: string;
  openSite: string;
  privacy: string;
  updated: string;
  ratesUnavailable: string;
  noCalcFound: string;
}

const STRINGS: Record<ExtLang, ExtStrings> = {
  en: {
    tabCalc: 'Calculate',
    tabConvert: 'Convert',
    tabCurrency: 'Currency',
    calcPlaceholder: 'Type expression, e.g. 12*(3+4)',
    calcError: 'Check your input',
    copy: 'Copy',
    copied: 'Copied',
    clear: 'Clear',
    history: 'Recent',
    swap: 'Swap',
    from: 'From',
    to: 'To',
    openSite: 'Open SciCalcX',
    privacy: 'Privacy',
    updated: 'Updated',
    ratesUnavailable: 'Offline: using saved/built-in rates',
    noCalcFound: 'No calculation found in this selection',
  },
  es: {
    tabCalc: 'Calcular',
    tabConvert: 'Convertir',
    tabCurrency: 'Divisas',
    calcPlaceholder: 'Escribe una expresión, ej. 12*(3+4)',
    calcError: 'Revisa tu entrada',
    copy: 'Copiar',
    copied: 'Copiado',
    clear: 'Limpiar',
    history: 'Recientes',
    swap: 'Intercambiar',
    from: 'De',
    to: 'A',
    openSite: 'Abrir SciCalcX',
    privacy: 'Privacidad',
    updated: 'Actualizado',
    ratesUnavailable: 'Sin conexión: usando tasas guardadas',
    noCalcFound: 'No se encontró ningún cálculo en la selección',
  },
  fr: {
    tabCalc: 'Calculer',
    tabConvert: 'Convertir',
    tabCurrency: 'Devises',
    calcPlaceholder: 'Saisissez une expression, ex. 12*(3+4)',
    calcError: 'Vérifiez votre saisie',
    copy: 'Copier',
    copied: 'Copié',
    clear: 'Effacer',
    history: 'Récents',
    swap: 'Inverser',
    from: 'De',
    to: 'Vers',
    openSite: 'Ouvrir SciCalcX',
    privacy: 'Confidentialité',
    updated: 'Mis à jour',
    ratesUnavailable: 'Hors ligne : taux enregistrés',
    noCalcFound: 'Aucun calcul trouvé dans cette sélection',
  },
  de: {
    tabCalc: 'Rechnen',
    tabConvert: 'Umrechnen',
    tabCurrency: 'Währung',
    calcPlaceholder: 'Ausdruck eingeben, z. B. 12*(3+4)',
    calcError: 'Eingabe prüfen',
    copy: 'Kopieren',
    copied: 'Kopiert',
    clear: 'Leeren',
    history: 'Verlauf',
    swap: 'Tauschen',
    from: 'Von',
    to: 'Nach',
    openSite: 'SciCalcX öffnen',
    privacy: 'Datenschutz',
    updated: 'Aktualisiert',
    ratesUnavailable: 'Offline: gespeicherte Kurse',
    noCalcFound: 'Keine Berechnung in dieser Auswahl gefunden',
  },
  ja: {
    tabCalc: '計算',
    tabConvert: '単位変換',
    tabCurrency: '通貨',
    calcPlaceholder: '数式を入力 (例: 12*(3+4))',
    calcError: '入力を確認してください',
    copy: 'コピー',
    copied: 'コピー済み',
    clear: 'クリア',
    history: '履歴',
    swap: '入替',
    from: '変換元',
    to: '変換先',
    openSite: 'SciCalcXを開く',
    privacy: 'プライバシー',
    updated: '更新',
    ratesUnavailable: 'オフライン: 保存済みレートを使用',
    noCalcFound: '選択範囲に計算が見つかりませんでした',
  },
  nl: {
    tabCalc: 'Berekenen',
    tabConvert: 'Omrekenen',
    tabCurrency: 'Valuta',
    calcPlaceholder: 'Typ een expressie, bijv. 12*(3+4)',
    calcError: 'Controleer je invoer',
    copy: 'Kopiëren',
    copied: 'Gekopieerd',
    clear: 'Wissen',
    history: 'Recent',
    swap: 'Omwisselen',
    from: 'Van',
    to: 'Naar',
    openSite: 'SciCalcX openen',
    privacy: 'Privacy',
    updated: 'Bijgewerkt',
    ratesUnavailable: 'Offline: opgeslagen koersen',
    noCalcFound: 'Geen berekening gevonden in deze selectie',
  },
  pt: {
    tabCalc: 'Calcular',
    tabConvert: 'Converter',
    tabCurrency: 'Moedas',
    calcPlaceholder: 'Digite uma expressão, ex. 12*(3+4)',
    calcError: 'Verifique sua entrada',
    copy: 'Copiar',
    copied: 'Copiado',
    clear: 'Limpar',
    history: 'Recentes',
    swap: 'Trocar',
    from: 'De',
    to: 'Para',
    openSite: 'Abrir SciCalcX',
    privacy: 'Privacidade',
    updated: 'Atualizado',
    ratesUnavailable: 'Offline: usando taxas salvas',
    noCalcFound: 'Nenhum cálculo encontrado nesta seleção',
  },
  ko: {
    tabCalc: '계산',
    tabConvert: '단위 변환',
    tabCurrency: '환율',
    calcPlaceholder: '수식 입력 (예: 12*(3+4))',
    calcError: '입력을 확인하세요',
    copy: '복사',
    copied: '복사됨',
    clear: '지우기',
    history: '최근',
    swap: '바꾸기',
    from: '원본',
    to: '대상',
    openSite: 'SciCalcX 열기',
    privacy: '개인정보',
    updated: '업데이트',
    ratesUnavailable: '오프라인: 저장된 환율 사용 중',
    noCalcFound: '선택한 텍스트에서 계산을 찾을 수 없습니다',
  },
  it: {
    tabCalc: 'Calcola',
    tabConvert: 'Converti',
    tabCurrency: 'Valute',
    calcPlaceholder: 'Inserisci espressione, es. 12*(3+4)',
    calcError: 'Controlla l\'input',
    copy: 'Copia',
    copied: 'Copiato',
    clear: 'Pulisci',
    history: 'Recenti',
    swap: 'Scambia',
    from: 'Da',
    to: 'A',
    openSite: 'Apri SciCalcX',
    privacy: 'Privacy',
    updated: 'Aggiornato',
    ratesUnavailable: 'Offline: tassi salvati',
    noCalcFound: 'Nessun calcolo trovato nella selezione',
  },
};

export function getExtLang(): ExtLang {
  try {
    const raw = (typeof chrome !== 'undefined' && chrome.i18n?.getUILanguage?.()) || navigator.language || 'en';
    const base = raw.split('-')[0].toLowerCase() as ExtLang;
    return base in STRINGS ? base : 'en';
  } catch {
    return 'en';
  }
}

export function getExtStrings(lang: ExtLang): ExtStrings {
  return STRINGS[lang] || STRINGS.en;
}
