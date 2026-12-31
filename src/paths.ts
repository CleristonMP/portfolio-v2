import type { Language } from './content/contracts';
export const base = import.meta.env?.BASE_URL ?? '/';
export const publicPath = (file: string) => base + file;
export const languagePath = (language: Language) =>
  publicPath(language === 'en' ? 'en/' : '');
export function languageFromPath(path: string): Language {
  return path === languagePath('en') ||
    path === languagePath('en') + 'index.html' ||
    path === languagePath('en').slice(0, -1)
    ? 'en'
    : 'pt';
}
