import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { SkillsSection } from '../src/sections/SkillsSection';
import { translations } from '../src/i18n/translations';

const skillIds = [
  'java-spring',
  'react-typescript',
  'android-mobile',
  'javascript-node',
  'sql-data',
  'software-architecture',
] as const;

describe.each(['pt', 'en'] as const)('informational skills %s', (language) => {
  it('exposes six ordered labels as a list without decorative icon names or actionable cards', () => {
    render(<SkillsSection language={language} text={translations[language]} />);
    const list = screen.getByRole('list', {
      name: new RegExp(translations[language].skills),
    });
    expect(list).toHaveAttribute(
      'aria-labelledby',
      screen.getByRole('heading', { level: 2 }).id,
    );
    const items = within(list).getAllByRole('listitem');
    expect(items).toHaveLength(skillIds.length);
    skillIds.forEach((id, index) => {
      const card = within(items[index]);
      expect(
        card.getByText(translations[language].skillLabels[id]),
      ).toBeVisible();
      expect(
        card.getByText(translations[language].skillDescriptions[id]),
      ).toBeVisible();
    });
    expect(within(list).queryByRole('img')).not.toBeInTheDocument();
    expect(within(list).queryByRole('button')).not.toBeInTheDocument();
    expect(within(list).queryByRole('link')).not.toBeInTheDocument();
    for (const item of items) {
      expect(item).not.toHaveAttribute('tabindex');
      expect(item.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
      expect(item.querySelector('svg')).toHaveAttribute('focusable', 'false');
    }
  });
});

it('updates only the highlighted card and clears the pointer offset on leave', async () => {
  render(<SkillsSection language="pt" text={translations.pt} />);
  const user = userEvent.setup();
  const [first, second] = screen.getAllByRole('listitem');
  for (const card of [first, second]) {
    vi.spyOn(card, 'getBoundingClientRect').mockReturnValue(
      new DOMRect(10, 20, 100, 100),
    );
  }

  await user.pointer({ target: first, coords: { clientX: 110, clientY: 20 } });
  expect(first).toHaveAttribute('data-skill-highlight', 'mouse');
  expect(first.style.getPropertyValue('--skill-glow-x')).toBe('8px');
  expect(first.style.getPropertyValue('--skill-glow-y')).toBe('-8px');

  await user.pointer({ target: first, coords: { clientX: 35, clientY: 70 } });
  expect(first.style.getPropertyValue('--skill-glow-x')).toBe('-4px');
  expect(first.style.getPropertyValue('--skill-glow-y')).toBe('0px');

  await user.pointer({ target: second, coords: { clientX: 60, clientY: 70 } });
  expect(first).not.toHaveAttribute('data-skill-highlight');
  expect(first.style.getPropertyValue('--skill-glow-x')).toBe('');
  expect(second).toHaveAttribute('data-skill-highlight', 'mouse');
  expect(second.style.getPropertyValue('--skill-glow-x')).toBe('0px');
});

it('clears a touch highlight after a short tap or a canceled pointer', () => {
  vi.useFakeTimers();
  try {
    render(<SkillsSection language="en" text={translations.en} />);
    const [card] = screen.getAllByRole('listitem');
    const touch = (type: string) =>
      fireEvent(
        card,
        Object.assign(new Event(type, { bubbles: true, cancelable: true }), {
          pointerType: 'touch',
          isPrimary: true,
        }),
      );
    expect(touch('pointerdown')).toBe(true);
    touch('pointerup');
    expect(card).toHaveAttribute('data-skill-highlight', 'touch');
    expect(card.style.getPropertyValue('--skill-glow-x')).toBe('');
    act(() => vi.advanceTimersByTime(250));
    expect(card).not.toHaveAttribute('data-skill-highlight');

    touch('pointerdown');
    expect(card).toHaveAttribute('data-skill-highlight', 'touch');
    expect(touch('pointercancel')).toBe(true);
    expect(card).not.toHaveAttribute('data-skill-highlight');
  } finally {
    vi.useRealTimers();
  }
});
