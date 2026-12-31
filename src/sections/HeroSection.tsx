import type { SectionProps } from '../content/contracts';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { useHeroParallax } from '../motion/useHeroParallax';

export function HeroSection({ text }: SectionProps) {
  const ambientRef = useHeroParallax();
  return (
    <section id="home" tabIndex={-1} className="hero container">
      <div className="ambient" ref={ambientRef} aria-hidden="true" />
      <div className="eyebrow">{text.tag}</div>
      <h1>
        <span>{text.heroIntro}</span>{' '}
        <span className="gradient-text">{text.heroAccent}</span>
      </h1>
      <p className="hero-subtitle">{text.heroSubtitle}</p>
      <p className="hero-lead">{text.hero}</p>
      <p className="hero-availability">
        <span className="pulse" aria-hidden="true" />
        {text.availability}
      </p>
      <div className="hero-actions">
        <a href="#contact" className="btn-primary">
          {text.cta}
          <ArrowUpRight size={17} />
        </a>
        <a href="#projects" className="btn-ghost">
          {text.works}
          <ArrowRight size={16} />
        </a>
      </div>
      <div className="hero-bottom">
        <span>{text.scrollHint}</span>
      </div>
    </section>
  );
}
