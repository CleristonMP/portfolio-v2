import { act } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { it, expect, vi } from 'vitest';
import App from '../src/App';
import { installMedia } from './media';
import { syncDocumentLanguage, urls } from '../src/i18n/seo';
import { translations } from '../src/i18n/translations';
import { approvedContactEndpoint } from '../src/content/contactSubmission';

it.each(['pt', 'en'] as const)(
  'hydrates %s even after a year change and keeps the form inert until ready',
  async (language) => {
    installMedia();
    vi.stubEnv('VITE_FORMSPREE_ENDPOINT', approvedContactEndpoint);
    history.replaceState(null, '', language === 'pt' ? '/' : '/en/');
    syncDocumentLanguage(language);
    const year = vi.spyOn(Date.prototype, 'getFullYear').mockReturnValue(2026);
    const container = document.createElement('div');
    document.body.append(container);
    container.innerHTML = renderToString(<App initialLanguage={language} />);
    const title = container.querySelector('h1');
    expect(container).toHaveTextContent(translations[language].hero);
    expect(container.querySelector('form button[type=submit]')).toBeDisabled();
    expect(container.querySelectorAll('form :disabled')).toHaveLength(4);
    expect(container.querySelector('dialog,video')).toBeNull();
    year.mockReturnValue(2027);
    const onRecoverableError = vi.fn();
    let root: ReturnType<typeof hydrateRoot> | undefined;
    try {
      await act(async () => {
        root = hydrateRoot(container, <App />, { onRecoverableError });
      });
      expect(onRecoverableError).not.toHaveBeenCalled();
      expect(container.querySelector('h1')).toBe(title);
      expect(container.querySelector('footer time')).toHaveTextContent('2027');
      expect(container.querySelector('form button[type=submit]')).toBeEnabled();
      expect(document.querySelector('link[rel=canonical]')).toHaveAttribute(
        'href',
        urls[language],
      );
      expect(document.querySelector('meta[property="og:url"]')).toHaveAttribute(
        'content',
        urls[language],
      );
    } finally {
      act(() => root?.unmount());
      container.remove();
      vi.unstubAllEnvs();
    }
  },
);
