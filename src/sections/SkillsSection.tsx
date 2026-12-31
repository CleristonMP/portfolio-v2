import type { SectionProps } from '../content/contracts';
import {
  Code2,
  Smartphone,
  Server,
  Layers,
  Database,
  BookOpen,
} from 'lucide-react';
import { skills } from '../content/skills';
import type { SkillIcon } from '../content/contracts';
import type { LucideIcon } from 'lucide-react';
import type { PointerEvent } from 'react';

const skillIcons: Record<SkillIcon, LucideIcon> = {
  server: Server,
  code: Code2,
  smartphone: Smartphone,
  layers: Layers,
  database: Database,
  book: BookOpen,
};

const touchHighlights = new WeakMap<HTMLLIElement, number>();
const touchHighlightDuration = 240;
const glowTravel = 8;

function resetGlow(card: HTMLLIElement) {
  card.style.removeProperty('--skill-glow-x');
  card.style.removeProperty('--skill-glow-y');
}

function moveGlow(event: PointerEvent<HTMLLIElement>) {
  if (event.pointerType !== 'mouse') return;
  const card = event.currentTarget;
  const { left, top, width, height } = card.getBoundingClientRect();
  card.dataset.skillHighlight = 'mouse';
  if (!width || !height) return;
  const offset = (position: number, start: number, extent: number) =>
    Math.max(-1, Math.min(1, ((position - start) / extent) * 2 - 1)) *
    glowTravel;
  card.style.setProperty(
    '--skill-glow-x',
    `${offset(event.clientX, left, width)}px`,
  );
  card.style.setProperty(
    '--skill-glow-y',
    `${offset(event.clientY, top, height)}px`,
  );
}

function endHover(event: PointerEvent<HTMLLIElement>) {
  const card = event.currentTarget;
  if (event.pointerType !== 'mouse' || card.dataset.skillHighlight !== 'mouse')
    return;
  delete card.dataset.skillHighlight;
  resetGlow(card);
}

function endTouch(card: HTMLLIElement) {
  window.clearTimeout(touchHighlights.get(card));
  touchHighlights.delete(card);
  if (card.dataset.skillHighlight === 'touch')
    delete card.dataset.skillHighlight;
}

function highlightTouch(event: PointerEvent<HTMLLIElement>) {
  if (event.pointerType !== 'touch' || !event.isPrimary) return;
  const card = event.currentTarget;
  endTouch(card);
  resetGlow(card);
  card.dataset.skillHighlight = 'touch';
  touchHighlights.set(
    card,
    window.setTimeout(() => endTouch(card), touchHighlightDuration),
  );
}

export function SkillsSection({ text }: SectionProps) {
  return (
    <section id="skills" tabIndex={-1} className="section skills-section">
      <div className="container">
        <div className="center-heading">
          <p className="kicker">{text.kickers.skills}</p>
          <h2 id="skills-title" data-reveal="title">
            {text.skills}
            <span className="dot">.</span>
          </h2>
          <p data-reveal="lead">{text.skillsLead}</p>
        </div>
        <ul className="skills-grid" role="list" aria-labelledby="skills-title">
          {skills.map(({ id, icon }) => {
            const Icon = skillIcons[icon];
            return (
              <li
                className="skill"
                key={id}
                onPointerEnter={moveGlow}
                onPointerMove={moveGlow}
                onPointerLeave={endHover}
                onPointerDown={highlightTouch}
                onPointerCancel={(event) => {
                  endHover(event);
                  if (event.pointerType === 'touch')
                    endTouch(event.currentTarget);
                }}
              >
                <span className="skill-icon">
                  <Icon
                    size={32}
                    strokeWidth={1.5}
                    aria-hidden="true"
                    focusable="false"
                  />
                </span>
                <span>{text.skillLabels[id]}</span>
                <p>{text.skillDescriptions[id]}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
