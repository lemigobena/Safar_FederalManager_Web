import type { Language } from '../types';

export const LANGUAGES: Language[] = ['EN', 'AM', 'AO'];

/** BCP 47 tags for the document language and date formatting. */
export const LOCALES: Record<Language, string> = { EN: 'en-GB', AM: 'am-ET', AO: 'om-ET' };

const STORAGE_KEY = 'safar_federal_lang';

export function loadLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return LANGUAGES.find((lang) => lang === saved) ?? 'EN';
  } catch {
    return 'EN';
  }
}

export function saveLanguage(lang: Language): void {
  document.documentElement.lang = LOCALES[lang];
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Storage can be blocked; the choice still applies to this visit.
  }
}
