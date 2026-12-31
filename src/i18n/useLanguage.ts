import { useEffect, useState, type MouseEvent } from 'react';
import type { Language } from '../content/contracts';
import { languageFromPath, languagePath } from '../paths';
import { translations } from './translations';
import { persistLanguage, syncDocumentLanguage } from './language';

export function useLanguage(initial?: Language) {
  const [language, setLanguage] = useState<Language>(
    () =>
      initial ??
      (typeof window === 'undefined'
        ? 'pt'
        : languageFromPath(window.location.pathname)),
  );
  useEffect(() => {
    syncDocumentLanguage(language);
    persistLanguage(language);
  }, [language]);
  useEffect(() => {
    const restore = () => setLanguage(languageFromPath(location.pathname));
    window.addEventListener('popstate', restore);
    return () => window.removeEventListener('popstate', restore);
  }, []);
  function toggleLanguage(event: MouseEvent<HTMLAnchorElement>) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.altKey ||
      event.ctrlKey ||
      event.shiftKey
    )
      return;
    event.preventDefault();
    const next = language === 'pt' ? 'en' : 'pt';
    history.pushState(
      null,
      '',
      languagePath(next) + location.search + location.hash,
    );
    setLanguage(next);
  }
  return { language, text: translations[language], toggleLanguage };
}
