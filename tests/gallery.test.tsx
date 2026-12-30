import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { ProjectsSection } from '../src/sections/ProjectsSection';
import { LearningSection } from '../src/sections/LearningSection';
import { projectGalleries } from '../src/content/galleries';
import { translations } from '../src/i18n/translations';

const originalShowModal = Object.getOwnPropertyDescriptor(
  HTMLDialogElement.prototype,
  'showModal',
);
const originalClose = Object.getOwnPropertyDescriptor(
  HTMLDialogElement.prototype,
  'close',
);
afterAll(() => {
  for (const [method, descriptor] of [
    ['showModal', originalShowModal],
    ['close', originalClose],
  ] as const) {
    if (descriptor)
      Object.defineProperty(HTMLDialogElement.prototype, method, descriptor);
    else Reflect.deleteProperty(HTMLDialogElement.prototype, method);
  }
});
beforeEach(() => {
  // jsdom has no native modal top layer, inert background, layout or media player.
  Object.defineProperty(HTMLDialogElement.prototype, 'showModal', {
    configurable: true,
    value: function (this: HTMLDialogElement) {
      this.setAttribute('open', '');
    },
  });
  Object.defineProperty(HTMLDialogElement.prototype, 'close', {
    configurable: true,
    value: function (this: HTMLDialogElement) {
      this.removeAttribute('open');
    },
  });
  vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {});
  vi.spyOn(HTMLMediaElement.prototype, 'load').mockImplementation(() => {});
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
});

describe.each(['pt', 'en'] as const)('gallery %s', (language) => {
  const text = translations[language];
  const controls = text.gallery;

  it('opens each project with its approved media and restores focus on close', async () => {
    render(<ProjectsSection language={language} text={text} />);
    const user = userEvent.setup();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(document.querySelector('video')).toBeNull();
    for (const collection of Object.values(projectGalleries)) {
      const trigger = screen.getByRole('button', {
        name: `${controls.explore} — ${collection.title}`,
      });
      expect(trigger).toHaveAccessibleDescription(
        controls.mediaCount.replace('{count}', String(collection.items.length)),
      );
      await user.click(trigger);
      const dialog = screen.getByRole('dialog', { name: collection.title });
      expect(dialog).toHaveAccessibleDescription(
        collection.items[0].caption[language],
      );
      expect(
        within(dialog).getByRole('button', { name: controls.close }),
      ).toHaveFocus();
      expect(document.body.style.overflow).toBe('hidden');
      const first = collection.items[0];
      expect(within(dialog).getByText(first.caption[language])).toBeVisible();
      expect(
        within(dialog).getByRole('button', { name: controls.previous }),
      ).toBeDisabled();
      await user.click(
        within(dialog).getByRole('button', { name: controls.close }),
      );
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      expect(trigger).toHaveFocus();
      expect(document.body.style.overflow).toBe('');
    }
  });

  it('navigates without wrapping, announces position and offers reversible enlargement', async () => {
    render(<ProjectsSection language={language} text={text} />);
    const user = userEvent.setup();
    await user.click(
      screen.getByRole('button', {
        name: `${controls.explore} — Reports Registry`,
      }),
    );
    const dialog = screen.getByRole('dialog');
    await user.click(
      within(dialog).getByRole('button', { name: controls.next }),
    );
    expect(within(dialog).getByRole('status')).toHaveTextContent('02 / 18');
    expect(
      within(dialog).getByText(
        projectGalleries['reports-registry'].items[1].caption[language],
      ),
    ).toBeVisible();
    await user.click(
      within(dialog).getByRole('button', { name: controls.zoom }),
    );
    const reset = within(dialog).getByRole('button', {
      name: controls.resetZoom,
    });
    expect(reset).toHaveAttribute('aria-pressed', 'true');
    expect(reset).toHaveFocus();
    expect(
      within(dialog).queryByRole('group', { name: controls.thumbnails }),
    ).not.toBeInTheDocument();
    expect(
      within(dialog).queryByRole('button', { name: controls.next }),
    ).not.toBeInTheDocument();
    expect(within(dialog).getByRole('status')).toHaveTextContent('02 / 18');
    await user.click(reset);
    expect(
      within(dialog).getByRole('button', { name: controls.zoom }),
    ).toHaveFocus();
    const choices = within(dialog).getByRole('group', {
      name: controls.thumbnails,
    });
    await user.click(within(choices).getAllByRole('button').at(-1)!);
    expect(
      within(dialog).getByRole('button', { name: controls.next }),
    ).toBeDisabled();
    const thumbnails = within(dialog).getByRole('group', {
      name: controls.thumbnails,
    });
    const first = within(thumbnails).getAllByRole('button')[0];
    await user.click(first);
    expect(first).toHaveAttribute('aria-pressed', 'true');
    expect(
      within(dialog).getByRole('button', { name: controls.previous }),
    ).toBeDisabled();
    fireEvent(dialog, new Event('cancel', { cancelable: true }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('opens DS Commerce in the store and resets each technical category', async () => {
    render(<ProjectsSection language={language} text={text} />);
    const user = userEvent.setup();
    await user.click(
      screen.getByRole('button', { name: controls.explore + ' — DS Commerce' }),
    );
    const dialog = within(screen.getByRole('dialog'));
    const [store, admin, api] = within(
      dialog.getByRole('group', { name: controls.categories }),
    ).getAllByRole('button');
    expect(store).toHaveAccessibleName(language === 'pt' ? 'Loja' : 'Store');
    expect(admin).toHaveAccessibleName(
      language === 'pt' ? 'Administração' : 'Administration',
    );
    expect(store).toHaveAttribute('aria-pressed', 'true');
    const status = dialog.getByRole('status');
    expect(status).toHaveTextContent('01 / 04');
    await user.click(dialog.getByRole('button', { name: controls.next }));
    expect(status).toHaveTextContent('02 / 04');
    await user.click(admin);
    expect(status).toHaveTextContent('01 / 05');
    await user.click(api);
    expect(status).toHaveTextContent('01 / 03');
    await user.click(store);
    expect(status).toHaveTextContent('01 / 04');
  });

  it('shows a single Web Matrículas report without redundant navigation', async () => {
    render(<ProjectsSection language={language} text={text} />);
    const user = userEvent.setup();
    await user.click(
      screen.getByRole('button', {
        name: `${controls.explore} — Web Matrículas`,
      }),
    );
    const dialog = within(screen.getByRole('dialog'));
    const categories = within(
      dialog.getByRole('group', { name: controls.categories }),
    ).getAllByRole('button');
    expect(dialog.getByRole('status')).toHaveTextContent('01 / 13');
    await user.click(categories[1]);
    expect(dialog.queryByRole('button', { name: controls.next })).toBeNull();
    expect(
      dialog.queryByRole('group', { name: controls.thumbnails }),
    ).toBeNull();
    expect(dialog.getByRole('img')).toHaveAttribute(
      'src',
      expect.stringContaining('wm-print.webp'),
    );
    await user.click(categories[2]);
    expect(dialog.getByRole('status')).toHaveTextContent('01 / 03');
  });
  it('resets position and thumbnails on category changes and reads reports at actual size', async () => {
    render(<ProjectsSection language={language} text={text} />);
    const user = userEvent.setup();
    await user.click(
      screen.getByRole('button', {
        name: `${controls.explore} — Reports Registry`,
      }),
    );
    const dialog = within(screen.getByRole('dialog'));
    const categories = dialog.getByRole('group', { name: controls.categories });
    const [application, reports] = within(categories).getAllByRole('button');
    const status = dialog.getByRole('status');
    expect(application).toHaveAttribute('aria-pressed', 'true');
    expect(status).toHaveTextContent('01 / 18');
    await user.click(
      dialog.getByRole('button', { name: reports.textContent! }),
    );
    expect(status).toHaveTextContent('01 / 02');
    expect(
      within(
        dialog.getByRole('group', { name: controls.thumbnails }),
      ).getAllByRole('button'),
    ).toHaveLength(2);
    const viewport = dialog.getByRole('region');
    viewport.focus();
    await user.keyboard('{ArrowRight}');
    expect(status).toHaveTextContent('02 / 02');
    await user.click(dialog.getByRole('button', { name: controls.zoom }));
    await user.click(dialog.getByRole('button', { name: controls.actualSize }));
    expect(viewport).toHaveClass('is-actual-size');
    await user.click(dialog.getByRole('button', { name: controls.resetZoom }));
    expect(viewport).not.toHaveClass('is-actual-size');
    await user.click(dialog.getByRole('button', { name: 'Backend & API' }));
    expect(status).toHaveTextContent('01 / 03');
    await user.click(
      dialog.getByRole('button', { name: reports.textContent! }),
    );
    expect(status).toHaveTextContent('01 / 02');
  });

  it('wraps keyboard focus at both ends of the viewer controls', async () => {
    // Simulate visible controls only; native top-layer isolation is checked in the browser.
    vi.spyOn(Element.prototype, 'getClientRects').mockReturnValue([
      new DOMRect(0, 0, 44, 44),
    ] as unknown as DOMRectList);
    render(<ProjectsSection language={language} text={text} />);
    const user = userEvent.setup();
    await user.click(
      screen.getByRole('button', {
        name: `${controls.explore} — Reports Registry`,
      }),
    );
    const dialog = screen.getByRole('dialog');
    const close = within(dialog).getByRole('button', { name: controls.close });
    await user.keyboard('{Shift>}{Tab}{/Shift}');
    const thumbnails = within(dialog).getByRole('group', {
      name: controls.thumbnails,
    });
    expect(within(thumbnails).getAllByRole('button').at(-1)).toHaveFocus();
    await user.tab();
    expect(close).toHaveFocus();
  });

  it('opens the existing case at its import image and recovers from a media error', async () => {
    render(<ProjectsSection language={language} text={text} />);
    const user = userEvent.setup();
    const trigger = screen.getByRole('button', {
      name: new RegExp(`^${controls.explore}:`),
    });
    await user.click(trigger);
    const dialog = screen.getByRole('dialog', { name: 'Reports Registry' });
    expect(within(dialog).getByRole('status')).toHaveTextContent('04 / 18');
    const image = within(dialog)
      .getAllByRole('img')
      .find((entry) => entry.getAttribute('alt'))!;
    fireEvent.error(image);
    expect(within(dialog).getByRole('alert')).toHaveTextContent(controls.error);
    await user.click(
      within(dialog).getByRole('button', { name: controls.previous }),
    );
    expect(within(dialog).queryByRole('alert')).not.toBeInTheDocument();
    fireEvent(dialog, new Event('cancel', { cancelable: true }));
    expect(trigger).toHaveFocus();
  });

  it('loads video only when selected and stops it when changing media or closing', async () => {
    const { container } = render(
      <ProjectsSection language={language} text={text} />,
    );
    const user = userEvent.setup();
    await user.click(
      screen.getByRole('button', {
        name: `${controls.explore} — Audience-Counter`,
      }),
    );
    expect(document.querySelector('video')).toBeNull();
    const collection = projectGalleries['audience-counter'];
    const [app, demos] = within(
      screen.getByRole('group', { name: controls.categories }),
    ).getAllByRole('button');
    expect(app).toHaveAttribute('aria-pressed', 'true');
    const play = vi
      .spyOn(HTMLMediaElement.prototype, 'play')
      .mockResolvedValue(undefined);
    await user.click(demos);
    const videoItem = collection.items[6];
    const start = () =>
      user.click(
        screen.getByRole('button', {
          name: new RegExp('^' + controls.play + ' ·'),
        }),
      );
    expect(document.querySelector('video')).not.toHaveAttribute('src');
    expect(play).not.toHaveBeenCalled();
    await start();
    expect(play).toHaveBeenCalledTimes(1);
    const video = document.querySelector('video')!;
    expect(video).toHaveAttribute('preload', 'none');
    expect(video).toHaveAttribute('controls');
    expect(video).toHaveAttribute('playsinline');
    expect(video).toHaveAttribute(
      'src',
      expect.stringContaining('ac-overview.mp4'),
    );
    fireEvent.keyDown(video, { key: 'ArrowRight' });
    expect(document.querySelector('video')).toBe(video);
    expect(video).not.toHaveAttribute('autoplay');
    expect(video).toHaveAccessibleName(videoItem.caption[language]);
    expect(container.querySelector('video')).toBeNull(); // Portal is outside the page content.
    await user.click(screen.getByRole('button', { name: controls.next }));
    expect(video.pause).toHaveBeenCalled();
    expect(video.getAttribute('src')).toBeNull();
    await start();
    const second = document.querySelector('video')!;
    expect(second.src).toContain('ac-direct-demo.mp4');
    await user.click(app);
    expect(second).not.toHaveAttribute('src');
    expect(document.querySelector('video')).toBeNull();
    await user.click(demos);
    await start();
    const nextVideo = document.querySelector('video')!;
    fireEvent.error(nextVideo);
    expect(screen.getByRole('alert')).toHaveTextContent(controls.error);
    await user.click(screen.getByRole('button', { name: controls.close }));
    expect(nextVideo.pause).toHaveBeenCalled();
    expect(document.querySelector('video')).toBeNull();
  });

  it('enlarges a certificate without exposing a new credential URL', async () => {
    render(<LearningSection language={language} text={text} />);
    const user = userEvent.setup();
    const trigger = screen.getAllByRole('button', {
      name: new RegExp(`^${controls.viewImage}:`),
    })[0];
    await user.click(trigger);
    const dialog = screen.getByRole('dialog', {
      name: 'Formação Desenvolvedor Moderno',
    });
    expect(within(dialog).queryByRole('link')).not.toBeInTheDocument();
    for (const name of [controls.next, controls.previous]) {
      expect(within(dialog).queryByRole('button', { name })).toBeNull();
    }
    await user.click(
      within(dialog).getByRole('button', { name: controls.zoom }),
    );
    expect(
      within(dialog).getByRole('button', { name: controls.resetZoom }),
    ).toHaveFocus();
    await user.click(
      within(dialog).getByRole('button', { name: controls.close }),
    );
    expect(trigger).toHaveFocus();
  });
});

it('opens from the cover and dismisses only a complete backdrop click', async () => {
  render(<ProjectsSection language="en" text={translations.en} />);
  const user = userEvent.setup();
  const cover = screen.getByRole('button', {
    name: 'Open gallery from cover — Audience-Counter',
  });
  await user.click(cover);
  const dialog = screen.getByRole('dialog');
  vi.spyOn(dialog, 'getBoundingClientRect').mockReturnValue(
    new DOMRect(50, 50, 500, 500),
  );
  const next = within(dialog).getByRole('button', { name: 'Next media' });
  await user.click(next);
  expect(within(dialog).getByRole('status')).toHaveTextContent('02 / 06');
  expect(
    within(dialog).getByRole('link', {
      name: 'Google Play — Audience-Counter',
    }),
  ).toHaveAttribute(
    'href',
    'https://play.google.com/store/apps/details?id=com.cmp.audiencecounter',
  );
  const media = within(dialog).getByRole('region');
  const inside = { clientX: 100, clientY: 100 };
  const outside = { clientX: 10, clientY: 10 };
  await user.pointer([
    { keys: '[MouseLeft>]', target: media, coords: inside },
    { keys: '[/MouseLeft]', target: dialog, coords: outside },
  ]);
  expect(dialog).toBeInTheDocument();
  await user.pointer([
    { keys: '[MouseLeft>]', target: dialog, coords: outside },
    { keys: '[/MouseLeft]', target: media, coords: inside },
  ]);
  expect(dialog).toBeInTheDocument();
  await user.pointer({ keys: '[MouseLeft]', target: dialog, coords: inside });
  expect(dialog).toBeInTheDocument();
  await user.pointer({ keys: '[MouseLeft]', target: dialog, coords: outside });
  expect(dialog).not.toBeInTheDocument();
  expect(cover).toHaveFocus();
  expect(document.body.style.overflow).toBe('');
});

it('uses a horizontal swipe only on non-enlarged images and does not wrap', async () => {
  render(<ProjectsSection language="en" text={translations.en} />);
  const user = userEvent.setup();
  await user.click(
    screen.getByRole('button', { name: 'Explore project — Audience-Counter' }),
  );
  const dialog = within(screen.getByRole('dialog'));
  const media = dialog.getByRole('region');
  const status = dialog.getByRole('status');
  function swipe(clientX: number, clientY: number) {
    fireEvent.touchStart(media, { touches: [{ clientX: 100, clientY: 100 }] });
    fireEvent.touchEnd(media, {
      touches: [],
      changedTouches: [{ clientX, clientY }],
    });
  }
  swipe(180, 100);
  swipe(30, 20);
  expect(status).toHaveTextContent('01 / 06');
  await user.click(dialog.getByRole('button', { name: 'Enlarge' }));
  swipe(30, 100);
  expect(status).toHaveTextContent('01 / 06');
  await user.click(
    dialog.getByRole('button', { name: 'Return to normal view' }),
  );
  swipe(30, 100);
  expect(status).toHaveTextContent('02 / 06');
  await user.click(dialog.getByRole('button', { name: 'Demo videos' }));
  await user.click(dialog.getByRole('button', { name: /^Show media 3:/ }));
  swipe(180, 100);
  expect(status).toHaveTextContent('03 / 03');
  expect(dialog.getByRole('button', { name: 'Next media' })).toBeDisabled();
});
