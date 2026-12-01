'use client';

import { useEffect, useRef, useState } from 'react';

type Img = { src: string; w: number; h: number; alt: string };

export default function Carousel({ images, label }: { images: Img[]; label: string }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [status, setStatus] = useState('');
  const lastSettledRef = useRef(0);
  const userInteractedRef = useRef(false);

  const getNearestIndex = () => {
    const el = trackRef.current;
    if (!el) return 0;
    const items = Array.from(el.children) as HTMLElement[];
    if (!items.length) return 0;
    const center = el.scrollLeft + el.clientWidth / 2;
    let bestIdx = 0;
    let bestDist = Infinity;
    items.forEach((item, idx) => {
      const itemCenter = item.offsetLeft + item.offsetWidth / 2;
      const dist = Math.abs(itemCenter - center);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = idx;
      }
    });
    return bestIdx;
  };

  const scrollToSlide = (idx: number) => {
    const el = trackRef.current;
    if (!el) return;
    const clamped = ((idx % images.length) + images.length) % images.length;
    const target = el.children[clamped] as HTMLElement | undefined;
    if (!target) return;

    userInteractedRef.current = true;
    setActive(clamped);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const offset = target.offsetLeft - (el.clientWidth - target.offsetWidth) / 2;
    el.scrollTo({ left: offset, behavior: reduce ? 'auto' : 'smooth' });
  };

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    let rafId = 0;
    let fallbackTimer: ReturnType<typeof setTimeout> | null = null;
    const hasScrollEnd = 'onscrollend' in window;

    const handleSettle = () => {
      const settled = getNearestIndex();
      setActive(settled);
      if (userInteractedRef.current && settled !== lastSettledRef.current) {
        lastSettledRef.current = settled;
        setStatus(`Slide ${settled + 1} of ${images.length}`);
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          rafId = 0;
          setActive(getNearestIndex());
        });
      }
      if (!hasScrollEnd) {
        if (fallbackTimer) clearTimeout(fallbackTimer);
        fallbackTimer = setTimeout(() => {
          userInteractedRef.current = true;
          handleSettle();
        }, 120);
      }
    };

    const onPointerOrKey = () => {
      userInteractedRef.current = true;
    };

    el.addEventListener('scroll', onScroll, { passive: true });
    el.addEventListener('pointerdown', onPointerOrKey, { passive: true });
    if (hasScrollEnd) {
      el.addEventListener('scrollend', handleSettle);
    }

    return () => {
      el.removeEventListener('scroll', onScroll);
      el.removeEventListener('pointerdown', onPointerOrKey);
      if (hasScrollEnd) el.removeEventListener('scrollend', handleSettle);
      if (rafId) cancelAnimationFrame(rafId);
      if (fallbackTimer) clearTimeout(fallbackTimer);
    };
  }, [images.length]);

  const btnCls =
    'pointer-events-auto grid h-11 w-11 place-items-center rounded-full bg-forest text-xl text-chalk hover:bg-ink shadow-md transition touch-manipulation cursor-pointer';

  return (
    <div className="relative" role="region" aria-roledescription="carousel" aria-label={label}>
      <div className="pointer-events-none absolute inset-x-2 top-[42%] z-10 flex -translate-y-1/2 justify-between">
        <button
          type="button"
          aria-label="Previous photo"
          onClick={() => scrollToSlide(active - 1)}
          className={btnCls}
        >
          <span aria-hidden="true">‹</span>
        </button>
        <button
          type="button"
          aria-label="Next photo"
          onClick={() => scrollToSlide(active + 1)}
          className={btnCls}
        >
          <span aria-hidden="true">›</span>
        </button>
      </div>

      <ul
        ref={trackRef}
        tabIndex={0}
        aria-label={`${label}, scroll sideways`}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-3 pt-1 touch-manipulation [scrollbar-width:thin] motion-safe:scroll-smooth"
      >
        {images.map((i, idx) => (
          <li
            key={i.src || idx}
            role="group"
            aria-roledescription="slide"
            aria-label={`${idx + 1} of ${images.length}`}
            className="w-[85%] shrink-0 snap-center md:w-[58%]"
          >
            <div className="overflow-hidden rounded-xl bg-mist shadow-md border border-forest/10">
              <img
                src={encodeURI(i.src)}
                width={i.w}
                height={i.h}
                alt={i.alt || `Gallery photo ${idx + 1}`}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover transition duration-300 hover:scale-105"
              />
            </div>
            {i.alt && (
              <p className="mt-2 text-sm text-ink/80 text-center italic">{i.alt}</p>
            )}
          </li>
        ))}
      </ul>

      <p className="sr-only" role="status" aria-live="polite">
        {status}
      </p>

      <nav className="mt-2 flex items-center justify-center gap-1" aria-label="Choose a slide">
        {images.map((i, idx) => {
          const isCurrent = idx === active;
          return (
            <button
              key={i.src || idx}
              type="button"
              aria-label={`Go to photo ${idx + 1}`}
              aria-current={isCurrent ? 'true' : undefined}
              onClick={() => scrollToSlide(idx)}
              className="grid min-h-[28px] min-w-[28px] place-items-center p-1 cursor-pointer touch-manipulation"
            >
              <span
                aria-hidden="true"
                className={`block h-2.5 rounded-full transition-all ${
                  isCurrent ? 'w-6 bg-forest ring-2 ring-sun/80' : 'w-2.5 bg-forest/30 hover:bg-forest/60'
                }`}
              />
            </button>
          );
        })}
      </nav>
    </div>
  );
}
