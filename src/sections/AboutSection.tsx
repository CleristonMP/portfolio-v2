import { profile } from '../content/profile';
import { media } from '../content/media';
import type { SectionProps } from '../content/contracts';
import { ContentImage } from '../components/ContentImage';

export function AboutSection({ language, text }: SectionProps) {
  return (
    <section id="about" tabIndex={-1} className="section about-section">
      <div className="container about-grid">
        <div className="about-copy">
          <p className="kicker">{text.kickers.about}</p>
          <h2 data-reveal="title">
            {text.about}
            <span className="dot">.</span>
          </h2>
          <p className="about-accent" data-reveal="lead">
            {text.aboutAccent}
          </p>
          <p className="about-bio">{text.aboutText}</p>
          {profile.availability && (
            <p className="about-availability">
              {profile.availability[language]}
            </p>
          )}
          <div className="about-note">
            <span className="small-label">{text.methodLabel}</span>
            <p>{text.methodText}</p>
          </div>
        </div>
        <figure className="about-portrait">
          <ContentImage image={media.profilePortrait} language={language} />
        </figure>
      </div>
    </section>
  );
}
