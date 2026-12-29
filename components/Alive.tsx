'use client';

import { useEffect, useRef, type ReactNode } from 'react';

// True once the first page has started. See `late`.
let started = false;

// Plays the drawing inside it once, when it comes into view, and again when
// the pointer enters. Without this the drawing is simply there, finished.
export default function Alive({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const run = () => {
      delete el.dataset.on;
      void el.offsetWidth; // restarts the CSS animations
      el.dataset.on = '';
    };
    // On a slow phone the page is read before this script runs. A drawing that is
    // already in front of the visitor then stays, instead of starting over.
    let late = !started && performance.now() > 1500;
    setTimeout(() => { started = true; });
    const watch = new IntersectionObserver(([entry]) => {
      const seen = late;
      late = false;
      if (!entry.isIntersecting) return;
      if (!seen) run();
      watch.disconnect();
    }, { threshold: 0.4 });
    // The box itself has no size (display: contents), so its drawing is watched.
    watch.observe(el.firstElementChild ?? el);
    const host = el.closest('a') ?? el;
    host.addEventListener('mouseenter', run);
    return () => {
      watch.disconnect();
      host.removeEventListener('mouseenter', run);
    };
  }, []);

  return <div className="alive" ref={box}>{children}</div>;
}
