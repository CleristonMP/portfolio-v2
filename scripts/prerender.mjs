import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { createServer } from 'vite';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { JSDOM } from 'jsdom';
import { verifyPages } from './verify-pages.mjs';

const [, , output = 'dist', base = '/'] = process.argv;
const template = fs.readFileSync(path.join(output, 'index.html'), 'utf8');
// Load the same TSX, public base and production .env files as the client build.
const vite = await createServer({
  mode: 'production',
  base,
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
});
try {
  const { default: App } = await vite.ssrLoadModule('/src/App.tsx');
  const { syncDocumentLanguage, urls, alternates } =
    await vite.ssrLoadModule('/src/i18n/seo.ts');
  const { translations } = await vite.ssrLoadModule(
    '/src/i18n/translations.ts',
  );
  for (const language of Object.keys(urls)) {
    const dom = new JSDOM(template);
    const doc = dom.window.document;
    syncDocumentLanguage(language, doc);
    const directory = path.join(output, language === 'en' ? 'en' : '');
    fs.mkdirSync(directory, { recursive: true });
    const markup = renderToString(
      createElement(App, { initialLanguage: language }),
    );
    // Preserve React text separators and generated IDs exactly.
    fs.writeFileSync(
      path.join(directory, 'index.html'),
      dom
        .serialize()
        .replace(
          '<div id="root"></div>',
          () => '<div id="root">' + markup + '</div>',
        ),
    );
    dom.window.close();
  }
  const links = Object.entries(alternates)
    .map(
      ([lang, url]) =>
        '<xhtml:link rel="alternate" hreflang="' +
        lang +
        '" href="' +
        url +
        '"/>',
    )
    .join('\n');
  const entries = Object.values(urls)
    .map((url) => '<url><loc>' + url + '</loc>\n' + links + '\n</url>')
    .join('\n');
  fs.writeFileSync(
    path.join(output, 'sitemap.xml'),
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
      entries +
      '\n</urlset>\n',
  );
  verifyPages(output, base, translations);
} finally {
  await vite.close();
}
