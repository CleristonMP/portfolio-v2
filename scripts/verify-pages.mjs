import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { JSDOM } from 'jsdom';
import { stdout } from 'node:process';

export function verifyPages(output, base, translations) {
  const site = 'https://cleristonmp.github.io/portfolio-v2/';
  const urls = [site, site + 'en/'];
  const alternates = { 'pt-BR': site, en: urls[1], 'x-default': site };
  function checkLinks(parent) {
    const links = [...parent.querySelectorAll('[hreflang]')].filter(
      (link) =>
        link.rel === 'alternate' || link.getAttribute('rel') === 'alternate',
    );
    assert.equal(links.length, 3);
    assert.deepEqual(
      Object.fromEntries(
        links.map((link) => [
          link.getAttribute('hreflang'),
          link.getAttribute('href'),
        ]),
      ),
      alternates,
    );
  }
  const read = (file) => fs.readFileSync(path.join(output, file), 'utf8');
  const sitemap = new JSDOM(read('sitemap.xml'), {
    contentType: 'application/xml',
  }).window.document;
  assert.equal(
    sitemap.documentElement.namespaceURI,
    'http://www.sitemaps.org/schemas/sitemap/0.9',
  );
  assert.deepEqual(
    [...sitemap.querySelectorAll('loc')].map((loc) => loc.textContent),
    urls,
  );
  sitemap.querySelectorAll('url').forEach(checkLinks);

  for (const language of ['pt', 'en']) {
    const english = language === 'en';
    const url = urls[Number(english)];
    const text = translations[language];
    const doc = new JSDOM(read(english ? 'en/index.html' : 'index.html')).window
      .document;
    const lang = english ? 'en' : 'pt-BR';
    assert.equal(doc.documentElement.lang, lang);
    assert.equal(doc.title, text.metadata.title);
    assert.equal(
      doc.querySelector('meta[name="description"]').content,
      text.metadata.description,
    );
    assert.equal(doc.querySelector('link[rel="canonical"]').href, url);
    checkLinks(doc.head);
    const meta = (key) =>
      doc.querySelector('[property="' + key + '"],[name="' + key + '"]')
        .content;
    assert.equal(meta('og:url'), url);
    assert.equal(meta('author'), 'Cleriston Melo Pereira');
    assert.equal(meta('og:locale'), english ? 'en_US' : 'pt_BR');
    assert.equal(meta('og:locale:alternate'), english ? 'pt_BR' : 'en_US');
    assert.equal(meta('og:type'), 'website');
    assert.equal(meta('og:image:type'), 'image/jpeg');
    assert.equal(meta('og:image:width'), '1200');
    assert.equal(meta('og:image:height'), '630');
    assert.equal(meta('twitter:card'), 'summary_large_image');
    assert.equal(doc.querySelectorAll('.project-card').length, 4);
    assert.equal(doc.querySelector('.about-bio').textContent, text.aboutText);
    assert.equal(doc.querySelectorAll('#learning img').length, 4);
    assert.equal(doc.querySelectorAll('form :disabled').length, 4);
    for (const prefix of ['og', 'twitter']) {
      assert.equal(
        meta(prefix + ':image'),
        site + 'social/' + language + '.jpg',
      );
      assert.equal(meta(prefix + ':title'), doc.title);
      assert.equal(meta(prefix + ':description'), text.metadata.description);
      assert(meta(prefix + ':image:alt').includes('Cleriston Pereira'));
    }
    const graph = JSON.parse(
      doc.querySelector('script[type="application/ld+json"]').textContent,
    )['@graph'];
    const person = graph.find((n) => n['@type'] === 'Person');
    const page = graph.find((n) => n['@type'] === 'ProfilePage');
    assert.equal(page.mainEntity['@id'], person['@id']);
    assert.equal(
      page.isPartOf['@id'],
      graph.find((n) => n['@type'] === 'WebSite')['@id'],
    );
    assert.equal(person.name, 'Cleriston Melo Pereira');
    assert.equal(page.url, url);
    assert.equal(page.inLanguage, lang);
    assert.equal(person.sameAs.length, 2);
    assert(!/gmail\.com|mailto:|tel:/i.test(doc.documentElement.outerHTML));
    assert.equal(doc.querySelector('h1').textContent, 'Cleriston Pereira.');
    assert.equal(doc.querySelectorAll('main > section').length, 6);
    assert.equal(doc.querySelectorAll('.skill').length, 6);
    assert.equal(doc.querySelectorAll('.case-steps li').length, 4);
    assert(doc.querySelector('footer'));
    for (const value of [
      text.tag,
      text.availability,
      text.hero,
      text.contactForm.linkedInLogin,
      'Reports Registry',
      'Audience-Counter',
      'Web Matrículas',
      'DS Commerce',
      'Bootcamp React',
      'Apache POI',
    ])
      assert(doc.body.textContent.includes(value), value);
    assert.equal(
      doc.querySelector('.language').getAttribute('href'),
      base + (english ? '' : 'en/'),
    );
    assert.equal(
      doc.querySelector('footer a[download]').getAttribute('href'),
      base +
        'assets/documents/cleriston-pereira-' +
        (english ? 'en' : 'pt-br') +
        '.pdf',
    );
    assert(!doc.querySelector('video,dialog,link[as="image"]'));
    assert(doc.querySelector('form button[type="submit"]').disabled);
    for (const el of doc.querySelectorAll(
      '[src],link[rel~="icon"],link[rel="apple-touch-icon"],link[rel="stylesheet"],a[download]',
    )) {
      const ref = el.getAttribute('src') ?? el.getAttribute('href');
      if (ref.startsWith('https://fonts.googleapis.com/')) continue;
      assert(ref.startsWith(base), ref);
      assert(
        fs.statSync(path.join(output, ref.slice(base.length))).isFile(),
        ref,
      );
    }
    for (const ref of [meta('og:image'), person.image])
      assert(fs.statSync(path.join(output, ref.slice(site.length))).isFile());
  }
  stdout.write(
    'Verified static PT-BR/EN, metadata, linked entities, sitemap and assets for ' +
      base +
      '\n',
  );
}
