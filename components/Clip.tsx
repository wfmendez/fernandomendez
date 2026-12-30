'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { PauseIcon, PlayIcon } from './icons';

// `edge` draws a thin line around a recording that has the colour of the page.
export type ClipFile = { name: string; width: number; height: number; alt: string; edge?: boolean };

export type PlayLabels = { play: string; pause: string };

// A short silent recording of the real product. It loads and plays only while
// it is on screen, it can be paused, and it waits for a tap when the visitor
// asked their system for less motion.
export default function Clip({ clip, labels, priority }: { clip: ClipFile; labels: PlayLabels; priority?: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    stopped.current = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const watch = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !stopped.current) el.play().catch(() => {});
      else el.pause();
    }, { threshold: 0.35 });
    watch.observe(el);
    return () => watch.disconnect();
  }, []);

  const toggle = () => {
    const el = video.current;
    if (!el) return;
    stopped.current = !el.paused;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  };

  return (
    <div className={clip.edge ? 'clip edge' : 'clip'} style={{ aspectRatio: `${clip.width} / ${clip.height}` }}>
      {/* The first picture sits behind the video, which is empty until it plays.
          Unlike a poster, it can wait until it is near the screen. */}
      <div className="clip-view">
        <Image src={`/clips/${clip.name}.jpg`} alt="" fill priority={priority} sizes={clip.height > clip.width ? '280px' : '(max-width: 820px) 100vw, 60vw'} />
        <video
          ref={video}
          width={clip.width}
          height={clip.height}
          muted
          loop
          playsInline
          preload="none"
          aria-label={clip.alt}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        >
          <source src={`/clips/${clip.name}.webm`} type='video/webm; codecs="av01.0.08M.08"' />
          <source src={`/clips/${clip.name}.mp4`} type="video/mp4" />
        </video>
      </div>
      <button type="button" onClick={toggle} aria-label={playing ? labels.pause : labels.play}>
        {playing ? <PauseIcon /> : <PlayIcon />}
      </button>
    </div>
  );
}
