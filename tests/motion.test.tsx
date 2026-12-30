import { useRef, useState } from 'react';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterAll, afterEach, beforeEach, expect, it, vi } from 'vitest';
import { ModalDialog } from '../src/components/ModalDialog';
import { ProjectsSection } from '../src/sections/ProjectsSection';
import { ContactSection } from '../src/sections/ContactSection';
import { useSectionEntrances } from '../src/motion/useSectionEntrances';
import { HeroSection } from '../src/sections/HeroSection';
import { approvedContactEndpoint } from '../src/content/contactSubmission';
import { translations } from '../src/i18n/translations';

const originalMethods = ['showModal', 'close'].map((name) =>
  Object.getOwnPropertyDescriptor(HTMLDialogElement.prototype, name),
);
const originalAnimate = Object.getOwnPropertyDescriptor(
  HTMLElement.prototype,
  'animate',
);
const preference = new EventTarget() as MediaQueryList;
let reduced = false;
Object.defineProperty(preference, 'matches', { get: () => reduced });
interface PendingAnimation {
  element: HTMLElement;
  finish: () => void;
  cancel: ReturnType<typeof vi.fn>;
  options: KeyframeAnimationOptions;
}
let animations: PendingAnimation[];
let intersect: IntersectionObserverCallback;
let observed: Element[];
let unobserve: ReturnType<typeof vi.fn>;
let disconnect: ReturnType<typeof vi.fn>;

beforeEach(() => {
  reduced = false;
  animations = [];
  observed = [];
  unobserve = vi.fn();
  disconnect = vi.fn();
  vi.stubGlobal('matchMedia', () => preference);
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      constructor(callback: IntersectionObserverCallback) {
        intersect = callback;
      }
      observe(element: Element) {
        observed.push(element);
      }
      unobserve = unobserve;
      disconnect = disconnect;
    },
  );
  Object.defineProperty(HTMLElement.prototype, 'animate', {
    configurable: true,
    value: function (
      this: HTMLElement,
      _frames: Keyframe[],
      options: KeyframeAnimationOptions,
    ) {
      let finish!: () => void;
      let reject!: () => void;
      const finished = new Promise<void>((resolve, fail) => {
        finish = resolve;
        reject = fail;
      });
      const cancel = vi.fn(reject);
      animations.push({ element: this, finish, cancel, options });
      return { finished, cancel };
    },
  });
  for (const name of ['showModal', 'close']) {
    Object.defineProperty(HTMLDialogElement.prototype, name, {
      configurable: true,
      value: function (this: HTMLDialogElement) {
        if (name === 'showModal') this.setAttribute('open', '');
        else this.removeAttribute('open');
      },
    });
  }
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
  vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {});
  vi.spyOn(HTMLMediaElement.prototype, 'load').mockImplementation(() => {});
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllEnvs();
});
afterAll(() => {
  ['showModal', 'close'].forEach((name, index) => {
    const descriptor = originalMethods[index];
    if (descriptor)
      Object.defineProperty(HTMLDialogElement.prototype, name, descriptor);
    else Reflect.deleteProperty(HTMLDialogElement.prototype, name);
  });
  if (originalAnimate)
    Object.defineProperty(HTMLElement.prototype, 'animate', originalAnimate);
  else Reflect.deleteProperty(HTMLElement.prototype, 'animate');
});

function Sections({ lead = 'Projects stay available' }: { lead?: string }) {
  const ref = useSectionEntrances();
  return (
    <main ref={ref}>
      <section id="home">
        <h1>Immediate hero</h1>
      </section>
      <section id="projects">
        <h2 data-reveal="title">Projects</h2>
        <p data-reveal="lead">{lead}</p>
        <div>
          {['First card', 'Second card', 'Third card', 'Fourth card'].map(
            (name) => (
              <article key={name} data-reveal="card">
                <button>{name}</button>
              </article>
            ),
          )}
        </div>
      </section>
      <section id="skills">
        <p data-reveal="lead">Skills stay available</p>
      </section>
    </main>
  );
}
function enter(element: Element) {
  act(() =>
    intersect(
      [{ target: element, isIntersecting: true } as IntersectionObserverEntry],
      {} as IntersectionObserver,
    ),
  );
}
function DialogExample() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLButtonElement>(null);
  return (
    <>
      <button onClick={() => setOpen(true)}>Open</button>
      {open && (
        <ModalDialog
          className="test-dialog"
          titleId="title"
          descriptionId="description"
          initialFocus={ref}
          onClose={() => setOpen(false)}
        >
          <h2 id="title">Confirmation</h2>
          <p id="description">Accepted by the service</p>
          <button ref={ref} data-dialog-close>
            Close
          </button>
        </ModalDialog>
      )}
    </>
  );
}

it('reveals headings and cards once, preserving availability and limiting stagger', () => {
  const view = render(<Sections />);
  expect(screen.getByRole('heading', { name: 'Immediate hero' })).toBeVisible();
  expect(observed).toHaveLength(7);
  act(() =>
    intersect(
      observed.map(
        (target) =>
          ({ target, isIntersecting: true }) as IntersectionObserverEntry,
      ),
      {} as IntersectionObserver,
    ),
  );
  expect(animations.map(({ options }) => options.delay)).toEqual([
    0, 65, 0, 75, 150, 150, 65,
  ]);
  expect(animations.every(({ options }) => options.duration === 400)).toBe(
    true,
  );
  expect(screen.getByText('Projects stay available')).toBeVisible();
  view.rerender(<Sections lead="Projetos disponíveis" />);
  observed.forEach(enter);
  expect(animations).toHaveLength(7);
  expect(unobserve).toHaveBeenCalledTimes(7);
  view.unmount();
  expect(disconnect).toHaveBeenCalledOnce();
  expect(animations.every(({ cancel }) => cancel.mock.calls.length === 1)).toBe(
    true,
  );
});

it('keeps keyboard-focused cards immediately available', () => {
  render(<Sections />);
  const first = screen.getByRole('button', { name: 'First card' });
  const second = screen.getByRole('button', { name: 'Second card' });
  act(() => first.focus());
  enter(first.closest('article')!);
  expect(animations).toHaveLength(0);
  enter(second.closest('article')!);
  act(() => second.focus());
  expect(animations[0].cancel).toHaveBeenCalledOnce();
  expect(second).toHaveFocus();
});

it('limits hero background movement to eligible scrolling and cleans up on preference changes and unmount', () => {
  let desktopMotion = true;
  const query = new EventTarget();
  Object.defineProperty(query, 'matches', { get: () => desktopMotion });
  vi.stubGlobal('matchMedia', () => query);
  vi.stubGlobal('scrollY', 0);
  const frames = new Map<number, FrameRequestCallback>();
  let frameId = 0;
  vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
    frames.set(++frameId, callback);
    return frameId;
  });
  vi.stubGlobal('cancelAnimationFrame', (id: number) => frames.delete(id));
  const view = render(<HeroSection language="en" text={translations.en} />);
  const ambient = view.container.querySelector<HTMLElement>('.ambient')!;
  const scroll = (y: number) => {
    vi.stubGlobal('scrollY', y);
    window.dispatchEvent(new Event('scroll'));
  };
  scroll(200);
  scroll(800);
  expect(frames.size).toBe(1);
  const frame = frames.get(frameId)!;
  frames.delete(frameId);
  frame(0);
  expect(ambient.style.getPropertyValue('--hero-parallax-offset')).toBe('56px');
  scroll(100);
  desktopMotion = false;
  query.dispatchEvent(new Event('change'));
  expect(frames.size).toBe(0);
  expect(ambient.style.getPropertyValue('--hero-parallax-offset')).toBe('');
  scroll(200);
  expect(frames.size).toBe(0);
  view.unmount();
  desktopMotion = true;
  query.dispatchEvent(new Event('change'));
  scroll(340);
  expect(frames.size).toBe(0);
  vi.unstubAllGlobals();
});
it.each(['absent', 'initialization throws', 'animation throws'])(
  'keeps content available when motion is %s',
  (failure) => {
    if (failure === 'absent') vi.stubGlobal('IntersectionObserver', undefined);
    if (failure === 'initialization throws')
      vi.stubGlobal(
        'IntersectionObserver',
        class {
          constructor() {
            throw Error('Unavailable');
          }
        },
      );
    if (failure === 'animation throws')
      vi.spyOn(HTMLElement.prototype, 'animate').mockImplementation(() => {
        throw Error('Unavailable');
      });
    render(<Sections />);
    if (failure === 'animation throws') enter(observed[0]);
    expect(screen.getByText('Projects stay available')).toBeVisible();
    expect(
      screen.getByRole('heading', { name: 'Immediate hero' }),
    ).toBeVisible();
    expect(screen.getByRole('heading', { name: 'Projects' })).toBeVisible();
  },
);
it('keeps focus and scrolling locked throughout closing, including repeated immediate close requests', async () => {
  render(<DialogExample />);
  const trigger = screen.getByRole('button', { name: 'Open' });
  trigger.focus();
  fireEvent.click(trigger);
  const dialog = screen.getByRole('dialog');
  const close = within(dialog).getByRole('button');
  expect(close).toHaveFocus();
  expect(fireEvent.keyDown(close, { key: 'Escape' })).toBe(false);
  expect(fireEvent.keyDown(close, { key: 'Escape', repeat: true })).toBe(false);
  fireEvent(dialog, new Event('cancel', { cancelable: true }));
  expect(animations).toHaveLength(2); // opening interrupted; one closing
  expect(dialog).toBeInTheDocument();
  expect(close).toHaveFocus();
  expect(document.body.style.overflow).toBe('hidden');
  await act(() => animations.at(-1)!.finish());
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  expect(trigger).toHaveFocus();
  expect(document.body.style.overflow).toBe('');
  fireEvent.click(trigger);
  expect(screen.getByRole('dialog')).toBeInTheDocument();
});
it('unlocks after a stalled animation and cancels timers on unmount', async () => {
  vi.useFakeTimers();
  const view = render(<DialogExample />);
  fireEvent.click(screen.getByRole('button', { name: 'Open' }));
  fireEvent.click(screen.getByRole('button', { name: 'Close' }));
  act(() => vi.advanceTimersByTime(1000));
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  expect(document.body.style.overflow).toBe('');
  fireEvent.click(screen.getByRole('button', { name: 'Open' }));
  fireEvent.click(screen.getByRole('button', { name: 'Close' }));
  view.unmount();
  // Flush jsdom focus tasks; a leaked closing fallback would still be pending.
  await act(() => vi.advanceTimersByTimeAsync(0));
  expect(vi.getTimerCount()).toBe(0);
  expect(document.body.style.overflow).toBe('');
});
it('eliminates motion with an active preference and closes immediately', () => {
  reduced = true;
  render(
    <>
      <Sections />
      <DialogExample />
    </>,
  );
  enter(observed[0]);
  fireEvent.click(screen.getByRole('button', { name: 'Open' }));
  fireEvent.click(screen.getByRole('button', { name: 'Close' }));
  expect(animations).toHaveLength(0);
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
});
it('responds to reduced-motion changes during entrance and closing', async () => {
  render(
    <>
      <Sections />
      <DialogExample />
    </>,
  );
  enter(observed[0]);
  fireEvent.click(screen.getByRole('button', { name: 'Open' }));
  fireEvent.click(screen.getByRole('button', { name: 'Close' }));
  await act(() => {
    reduced = true;
    preference.dispatchEvent(new Event('change'));
  });
  expect(animations.every((x) => x.cancel.mock.calls.length)).toBe(true);
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  expect(document.body.style.overflow).toBe('');
});
it('pauses video at the start of closing, before the modal is removed', async () => {
  render(<ProjectsSection language="en" text={translations.en} />);
  fireEvent.click(
    screen.getByRole('button', { name: 'Explore project — Audience-Counter' }),
  );
  vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue(undefined);
  fireEvent.click(screen.getByRole('button', { name: 'Demo videos' }));
  fireEvent.click(screen.getByRole('button', { name: /^Play ·/ }));
  const video = document.querySelector('video')!;
  fireEvent.click(screen.getByRole('button', { name: 'Close viewer' }));
  expect(video.pause).toHaveBeenCalled();
  expect(screen.getByRole('dialog')).toBeInTheDocument();
  await act(() => animations.at(-1)!.finish());
  expect(document.querySelector('video')).toBeNull();
});
it('queues accepted contact until the gallery exit finishes, retaining one open modal', async () => {
  vi.stubEnv('VITE_FORMSPREE_ENDPOINT', approvedContactEndpoint);
  let accept!: (response: Response) => void;
  vi.stubGlobal(
    'fetch',
    vi.fn(
      () =>
        new Promise<Response>((resolve) => {
          accept = resolve;
        }),
    ),
  );
  render(
    <>
      <ProjectsSection language="en" text={translations.en} />
      <ContactSection language="en" text={translations.en} />
    </>,
  );
  for (const [name, value] of [
    ['Name', 'Visitor'],
    ['Email', 'visitor@example.com'],
    ['Message', 'Simulation only'],
  ]) {
    fireEvent.change(screen.getByRole('textbox', { name }), {
      target: { value },
    });
  }
  fireEvent.submit(screen.getByRole('form'));
  fireEvent.click(
    screen.getByRole('button', { name: 'Explore project — Reports Registry' }),
  );
  await act(() => accept(Response.json({ ok: true })));
  fireEvent.click(screen.getByRole('button', { name: 'Close viewer' }));
  expect(screen.getAllByRole('dialog')).toHaveLength(1);
  expect(screen.getByRole('dialog')).toHaveAccessibleName('Reports Registry');
  await act(() => animations.at(-1)!.finish());
  expect(screen.getAllByRole('dialog')).toHaveLength(1);
  expect(screen.getByRole('dialog')).toHaveAccessibleName(
    translations.en.contactForm.submission.confirmationTitle,
  );
  const confirmation = screen.getByRole('dialog');
  await userEvent.setup().pointer({
    keys: '[MouseLeft]',
    target: confirmation,
    coords: { clientX: -1, clientY: -1 },
  });
  expect(confirmation).toBeInTheDocument();
  expect(document.body.style.overflow).toBe('hidden');
});
