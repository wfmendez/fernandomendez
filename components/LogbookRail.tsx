'use client';

import { useEffect, useRef, useState } from 'react';

// Sticky index beside the logbook; highlights the part being read.
export default function LogbookRail({ weeks }: { weeks: { id: string; label: string }[] }) {
  const [active, setActive] = useState(weeks[0]?.id);

  // After a click, the chosen part stays marked until the reader scrolls: near
  // the end of the page there may be no room left to bring it to the top.
  const chosen = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      if (chosen.current) return;
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const line = window.innerHeight * 0.35;
      const reached = weeks.filter(w => {
        const el = document.getElementById(w.id);
        return el && el.getBoundingClientRect().top <= line;
      });
      const current = atEnd ? weeks.at(-1) : reached.at(-1) ?? weeks[0];
      if (current) setActive(current.id);
    };
    const release = () => { chosen.current = false; };
    const gestures = ['wheel', 'touchmove', 'keydown', 'pointerdown'] as const;

    window.addEventListener('scroll', onScroll, { passive: true });
    gestures.forEach(g => window.addEventListener(g, release, { passive: true }));
    return () => {
      window.removeEventListener('scroll', onScroll);
      gestures.forEach(g => window.removeEventListener(g, release));
    };
  }, [weeks]);

  return (
    <nav className="log-rail" aria-label="Logbook index">
      <span className="log-rail-title">Index</span>
      <ol>
        {weeks.map(w => (
          <li key={w.id}>
            <a
              href={`#${w.id}`}
              className={active === w.id ? 'active' : undefined}
              onClick={() => { chosen.current = true; setActive(w.id); }}
            >
              {w.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
