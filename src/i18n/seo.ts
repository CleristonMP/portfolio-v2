import type { Language } from '../content/contracts';
import { profile } from '../content/profile';
import { getVerifiedUrl } from '../content/links';
import { media } from '../content/media';
import { translations } from './translations';

const site = 'https://cleristonmp.github.io/portfolio-v2/';
const author = 'Cleriston Melo Pereira';
export const urls = { pt: site, en: site + 'en/' };
export const alternates = {
  'pt-BR': urls.pt,
  en: urls.en,
  'x-default': urls.pt,
};
const locales = { pt: 'pt_BR', en: 'en_US' };

export function syncDocumentLanguage(
  language: Language,
  doc: Document = document,
) {
  const text = translations[language];
  const { title, description } = text.metadata;
  const lang = language === 'pt' ? 'pt-BR' : 'en';
  const url = urls[language];
  const image = site + 'social/' + language + '.jpg';
  const alt =
    profile.name + ' · ' + text.tag + ' · Java · Spring Boot · React · Kotlin';
  doc.documentElement.lang = lang;
  doc.title = title;
  function upsert(
    tag: 'meta' | 'link' | 'script',
    attributes: Record<string, string>,
  ) {
    const selector =
      tag +
      Object.entries(attributes)
        .map(([key, value]) => '[' + key + '="' + value + '"]')
        .join('');
    const existing = doc.head.querySelector(selector);
    if (existing) return existing;
    const element = doc.createElement(tag);
    for (const [key, value] of Object.entries(attributes))
      element.setAttribute(key, value);
    doc.head.append(element);
    return element;
  }
  upsert('link', { rel: 'canonical' }).setAttribute('href', url);
  for (const [hreflang, href] of Object.entries(alternates))
    upsert('link', { rel: 'alternate', hreflang }).setAttribute('href', href);
  const tags = {
    description,
    author,
    'og:type': 'website',
    'og:title': title,
    'og:description': description,
    'og:url': url,
    'og:site_name': profile.name,
    'og:locale': locales[language],
    'og:locale:alternate': locales[language === 'pt' ? 'en' : 'pt'],
    'og:image': image,
    'og:image:type': 'image/jpeg',
    'og:image:width': '1200',
    'og:image:height': '630',
    'og:image:alt': alt,
    'twitter:card': 'summary_large_image',
    'twitter:title': title,
    'twitter:description': description,
    'twitter:image': image,
    'twitter:image:alt': alt,
  };
  for (const [key, value] of Object.entries(tags))
    upsert(
      'meta',
      key.startsWith('og:') ? { property: key } : { name: key },
    ).setAttribute('content', value);

  const person = site + '#person';
  const website = site + '#website';
  const graph = [
    {
      '@type': 'Person',
      '@id': person,
      name: author,
      alternateName: profile.name,
      url: site,
      image: site + media.profilePortrait.src,
      jobTitle: text.tag,
      description: text.hero,
      knowsAbout: Object.values(text.skillLabels),
      sameAs: profile.contacts
        .filter((c) => c.kind === 'github' || c.kind === 'linkedin')
        .map((c) => getVerifiedUrl(c.link))
        .filter(Boolean),
    },
    {
      '@type': 'WebSite',
      '@id': website,
      url: site,
      name: profile.name,
      inLanguage: ['pt-BR', 'en'],
      author: { '@id': person },
    },
    {
      '@type': 'ProfilePage',
      '@id': url + '#profile',
      url,
      name: title,
      description,
      inLanguage: lang,
      isPartOf: { '@id': website },
      mainEntity: { '@id': person },
    },
  ];
  upsert('script', { type: 'application/ld+json' }).textContent =
    JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph,
    }).replaceAll('<', '\\u003c');
}
