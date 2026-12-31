import { publicPath } from '../paths';
import { useId, useLayoutEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Play,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { ModalDialog } from './ModalDialog';
import { ProjectLinks } from './ProjectLinks';
import { animateSafely, motion } from '../motion/motion';
import type {
  GalleryCollection,
  GalleryItem,
  Language,
  Project,
  Translation,
} from '../content/contracts';

interface GalleryViewerProps {
  readonly collection: GalleryCollection;
  readonly initialIndex?: number;
  readonly language: Language;
  readonly text: Translation['gallery'];
  readonly project?: Project;
  readonly projectLinkLabels?: Translation['projectLinks'];
  readonly onClose: () => void;
}

function GalleryMedia({
  item,
  language,
  direction,
  errorText,
  playLabel,
}: {
  readonly item: GalleryItem;
  readonly language: Language;
  readonly direction: number;
  readonly errorText: string;
  readonly playLabel: string;
}) {
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  useLayoutEffect(() => {
    const video = videoRef.current;
    const element = video ?? imageRef.current;
    const animation =
      element &&
      animateSafely(
        element,
        [
          { opacity: 0.7, transform: `translateX(${direction * 8}px)` },
          { opacity: 1, transform: 'none' },
        ],
        motion.media,
      );
    return () => {
      animation?.cancel();
      if (video?.hasAttribute('src')) {
        video.pause();
        video.removeAttribute('src');
        video.load();
      }
    };
  }, [direction]);

  if (failed) return <p role="alert">{errorText}</p>;
  if (item.kind === 'video') {
    function playDemo(src: string) {
      const video = videoRef.current;
      if (!video || video.hasAttribute('src')) return;
      video.src = publicPath(src);
      video.controls = true;
      video.focus({ preventScroll: true });
      setStarted(true);
      void video.play().catch(() => {
        if (video.isConnected && video.hasAttribute('src') && !video.error) {
          video.removeAttribute('src');
          video.load();
          setStarted(false);
        }
      });
    }
    return (
      <>
        <video
          ref={videoRef}
          playsInline
          poster={publicPath(item.poster.src)}
          width={item.poster.width}
          height={item.poster.height}
          controls={started}
          preload="none"
          aria-label={item.caption[language]}
          onError={(event) => {
            event.currentTarget.pause();
            setFailed(true);
          }}
        />
        {!started && (
          <button
            type="button"
            className="gallery-play"
            aria-label={playLabel}
            onClick={() => playDemo(item.src)}
          >
            <Play aria-hidden="true" fill="currentColor" size={24} />
          </button>
        )}
      </>
    );
  }
  return (
    <img
      ref={imageRef}
      src={publicPath(item.image.src)}
      width={item.image.width}
      height={item.image.height}
      alt={item.image.alt[language]}
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}

export function GalleryViewer({
  collection,
  initialIndex = 0,
  language,
  text,
  project,
  projectLinkLabels,
  onClose,
}: GalleryViewerProps) {
  const [{ index, direction }, setSelection] = useState({
    index: initialIndex,
    direction: 0,
  });
  const [enlarged, setEnlarged] = useState(false);
  const [actualSize, setActualSize] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const thumbnailsRef = useRef<HTMLDivElement>(null);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const titleId = useId();
  const descriptionId = useId();
  const captionId = useId();
  const item = collection.items[index];
  const category = collection.categories?.find((group) =>
    group.items.includes(item),
  );
  const items = category?.items ?? collection.items;
  const localIndex = items.indexOf(item);
  const technologies = [
    ...(project?.stack ?? []),
    ...(project?.platforms ?? []),
  ];
  const total = items.length;
  const position = category
    ? [localIndex + 1, total]
        .map((value) => String(value).padStart(2, '0'))
        .join(' / ')
    : text.position
        .replace('{current}', String(index + 1))
        .replace('{total}', String(total));

  useLayoutEffect(() => {
    const strip = thumbnailsRef.current;
    if (viewportRef.current) {
      viewportRef.current.scrollTop = 0;
      viewportRef.current.scrollLeft = 0;
    }
    if (strip && localIndex === 0) strip.scrollLeft = 0;
    const active = strip?.querySelector<HTMLButtonElement>(
      '[aria-pressed="true"]',
    );
    if (!strip || !active) return;
    const { left, right } = active.getBoundingClientRect();
    const bounds = strip.getBoundingClientRect();
    if (left < bounds.left) strip.scrollLeft += left - bounds.left - 4;
    else if (right > bounds.right) strip.scrollLeft += right - bounds.right + 4;
  }, [index, localIndex, actualSize]);

  function choose(nextIndex: number, moveFocus = false) {
    if (nextIndex === localIndex || nextIndex < 0 || nextIndex >= total) return;
    setSelection({
      index: collection.items.indexOf(items[nextIndex]),
      direction: Math.sign(nextIndex - localIndex),
    });
    setEnlarged(false);
    if (moveFocus) viewportRef.current?.focus({ preventScroll: true });
  }

  return (
    <ModalDialog
      className={`gallery-dialog${category ? ' gallery-dialog-categorized' : ''}${enlarged ? ' gallery-dialog-expanded' : ''}`}
      titleId={titleId}
      descriptionId={project ? captionId : descriptionId}
      initialFocus={closeRef}
      onClose={onClose}
      dismissOnBackdrop
    >
      <header className="gallery-header">
        <div className="gallery-heading">
          {collection.category && (
            <p className="gallery-category">{collection.category[language]}</p>
          )}
          <h2 id={titleId}>{collection.title}</h2>
          {!project && (
            <p id={descriptionId}>{collection.description[language]}</p>
          )}
          {technologies.length > 0 && (
            <ul className="gallery-technologies">
              {technologies.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>
          )}
        </div>
        <button
          className="gallery-icon gallery-close"
          ref={closeRef}
          type="button"
          data-dialog-close
          aria-label={text.close}
        >
          <X size={22} aria-hidden="true" />
        </button>
        {collection.categories && !enlarged && (
          <div
            className="gallery-categories"
            role="group"
            aria-label={text.categories}
          >
            {collection.categories.map((group) => (
              <button
                key={group.items[0].id}
                type="button"
                aria-pressed={category === group}
                onClick={() => {
                  if (category !== group) {
                    setSelection({
                      index: collection.items.indexOf(group.items[0]),
                      direction: 0,
                    });
                  }
                }}
              >
                {group.label[language]}
              </button>
            ))}
          </div>
        )}
        {project && projectLinkLabels && (
          <div className="gallery-links">
            <ProjectLinks project={project} labels={projectLinkLabels} />
          </div>
        )}
      </header>
      <div className="gallery-content">
        <div
          className={`gallery-stage${total > 1 && !enlarged ? ' has-navigation' : ''}`}
        >
          <button
            className="gallery-icon gallery-arrow gallery-previous"
            type="button"
            aria-label={text.previous}
            disabled={localIndex === 0}
            hidden={total === 1 || enlarged}
            onClick={() => choose(localIndex - 1, localIndex === 1)}
          >
            <ChevronLeft size={22} aria-hidden="true" />
          </button>
          <button
            className="gallery-icon gallery-arrow gallery-next"
            type="button"
            aria-label={text.next}
            disabled={localIndex === total - 1}
            hidden={total === 1 || enlarged}
            onClick={() => choose(localIndex + 1, localIndex === total - 2)}
          >
            <ChevronRight size={22} aria-hidden="true" />
          </button>
          <div
            className={`gallery-viewport${item.kind === 'video' ? ' is-video' : ''}${actualSize ? ' is-actual-size' : ''}`}
            ref={viewportRef}
            role="region"
            aria-labelledby={captionId}
            tabIndex={0}
            onKeyDown={(event) => {
              if (!category || enlarged || event.target !== event.currentTarget)
                return;
              if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
                event.preventDefault();
                choose(localIndex + (event.key === 'ArrowLeft' ? -1 : 1));
              }
            }}
            onTouchStart={(event) => {
              const touch = event.touches[0];
              swipeStart.current =
                !enlarged && item.kind === 'image' && event.touches.length === 1
                  ? { x: touch.clientX, y: touch.clientY }
                  : null;
            }}
            onTouchCancel={() => {
              swipeStart.current = null;
            }}
            onTouchEnd={(event) => {
              const start = swipeStart.current;
              swipeStart.current = null;
              const touch = event.changedTouches[0];
              if (
                !start ||
                !touch ||
                event.touches.length ||
                enlarged ||
                item.kind !== 'image'
              )
                return;
              const dx = touch.clientX - start.x;
              const dy = touch.clientY - start.y;
              if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.5) {
                choose(localIndex + (dx < 0 ? 1 : -1));
              }
            }}
          >
            <GalleryMedia
              key={item.id}
              item={item}
              language={language}
              direction={direction}
              errorText={text.error}
              playLabel={
                item.kind === 'video'
                  ? [
                      text.play,
                      item.thumbnailLabel?.[language],
                      item.duration,
                    ].join(' · ')
                  : ''
              }
            />
          </div>
          <div className="gallery-media-bar">
            <div className="gallery-position">
              <p role="status" aria-live="polite" aria-atomic="true">
                {category && (
                  <span className="gallery-sr-only">
                    {category.label[language]} ·{' '}
                  </span>
                )}
                {position}
              </p>
              {total > 1 && (
                <span className="gallery-progress" aria-hidden="true">
                  {items.map((entry, entryIndex) => (
                    <span
                      key={entry.id}
                      className={
                        entryIndex === localIndex ? 'is-current' : undefined
                      }
                    />
                  ))}
                </span>
              )}
            </div>
            {category && enlarged && (
              <button
                className="gallery-icon gallery-actual-size"
                type="button"
                aria-label={actualSize ? text.fit : text.actualSize}
                title={actualSize ? text.fit : text.actualSize}
                aria-pressed={actualSize}
                onClick={() => setActualSize((value) => !value)}
              >
                {actualSize ? (
                  <ZoomOut size={18} aria-hidden="true" />
                ) : (
                  <ZoomIn size={18} aria-hidden="true" />
                )}
              </button>
            )}
            {item.kind === 'image' && (
              <button
                className="gallery-icon gallery-zoom-button"
                type="button"
                aria-label={enlarged ? text.resetZoom : text.zoom}
                aria-pressed={enlarged}
                onClick={() => {
                  setActualSize(false);
                  setEnlarged((current) => !current);
                }}
              >
                {enlarged ? (
                  <Minimize2 size={18} aria-hidden="true" />
                ) : (
                  <Maximize2 size={18} aria-hidden="true" />
                )}
              </button>
            )}
          </div>
        </div>
        <p className="gallery-caption" id={captionId}>
          {item.caption[language]}
        </p>
        {total > 1 && (
          <div
            className="gallery-thumbnails"
            role="group"
            aria-label={text.thumbnails}
            ref={thumbnailsRef}
            hidden={enlarged}
          >
            {items.map((entry, entryIndex) => (
              <button
                key={entry.id}
                type="button"
                aria-pressed={entryIndex === localIndex}
                aria-label={text.choose
                  .replace('{number}', String(entryIndex + 1))
                  .replace(
                    '{caption}',
                    entry.kind === 'video'
                      ? [
                          text.video,
                          entry.thumbnailLabel?.[language],
                          entry.duration,
                          entry.caption[language],
                        ].join(' · ')
                      : entry.caption[language],
                  )}
                onClick={() => choose(entryIndex)}
              >
                <img
                  src={publicPath(entry.thumbnail.src)}
                  width={entry.thumbnail.width}
                  height={entry.thumbnail.height}
                  alt=""
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.style.visibility = 'hidden';
                  }}
                />
                <span aria-hidden="true">
                  <span className="gallery-thumb-number">
                    {String(entryIndex + 1).padStart(2, '0')}
                  </span>
                  {entry.thumbnailLabel?.[language] ?? entry.caption[language]}
                  {entry.kind === 'video' && (
                    <>
                      <Play size={14} />
                      {entry.duration}
                    </>
                  )}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </ModalDialog>
  );
}
