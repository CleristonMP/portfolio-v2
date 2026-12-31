import { useSyncExternalStore } from 'react';
import { publicPath } from '../../paths';
import type { SectionProps } from '../../content/contracts';
import { profile } from '../../content/profile';
import { getVerifiedUrl } from '../../content/links';

// A static page can outlive its build year. Hydrate the printed year first.
const subscribe = () => () => {};
const currentYear = () => new Date().getFullYear();
function printedYear() {
  if (typeof document === 'undefined') return currentYear();
  return (
    Number(document.querySelector('.footer-identity time')?.textContent) ||
    currentYear()
  );
}

export function Footer({ language, text }: SectionProps) {
  const year = useSyncExternalStore(subscribe, currentYear, printedYear);
  const github = profile.contacts.find((contact) => contact.kind === 'github');
  const githubUrl = getVerifiedUrl(github?.link);
  const resume = profile.resume?.[language];

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-identity">
          <span className="brand">
            {profile.brand.firstName}
            <span className="brand-accent">_</span>
            {profile.brand.lastName}
          </span>
          <p>
            © <time>{year}</time> · {text.footer}
          </p>
        </div>
        <nav
          className="footer-navigation"
          aria-label={text.accessibility.footerNavigation}
        >
          <a href="#projects">{text.navigation[0]}</a>
          <a href="#contact">{text.navigation[4]}</a>
          {githubUrl && (
            <a href={githubUrl} target="_blank" rel="noopener noreferrer">
              {text.contactForm.profileLink}
            </a>
          )}
          {resume && (
            <a
              href={publicPath(resume.src)}
              download
              hrefLang={resume.language}
              type="application/pdf"
            >
              {text.downloadResume}
            </a>
          )}
          <a className="footer-top" href="#home">
            {text.backToTop}
          </a>
        </nav>
      </div>
    </footer>
  );
}
