import React, { useEffect, useRef, useState } from 'react';
import { CoverItem, Quote } from './Coverflow.tsx';

interface VideoWheelProps {
  videos: CoverItem[];
  quotes: Quote[];
}

const STEP = 17; // degrees between neighbouring cards on the wheel
const SPEED = 0.22; // cards per second

export const VideoWheel: React.FC<VideoWheelProps> = ({ videos, quotes }) => {
  // alternate video, quote, video, quote...
  const cards = videos.flatMap((video, i) => [{ video }, ...(quotes[i] ? [{ quote: quotes[i] }] : [])]) as {
    video?: CoverItem;
    quote?: Quote;
  }[];
  const n = cards.length;

  const stage = useRef<HTMLDivElement>(null);
  const els = useRef<(HTMLDivElement | null)[]>([]);
  const pos = useRef(0); // which card is at the top, fractional while turning
  const target = useRef<number | null>(null);
  const hover = useRef(false);
  const drag = useRef<{ x: number; pos: number; moved: boolean } | null>(null);
  const justDragged = useRef(false);
  const [playing, setPlaying] = useState<number | null>(null);
  const [stopped, setStopped] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  // signed distance of card i from the top, the short way round
  const offset = (i: number) => {
    const d = (((i - pos.current) % n) + n) % n;
    return d > n / 2 ? d - n : d;
  };

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let last = 0;
    const frame = (t: number) => {
      const dt = Math.min((t - last) / 1000, 0.05);
      last = t;
      if (target.current !== null) {
        const gap = target.current - pos.current;
        pos.current = reduce || Math.abs(gap) < 0.002 ? target.current : pos.current + gap * Math.min(1, dt * 7);
        if (pos.current === target.current) target.current = null;
      } else if (!stopped && playing === null && !hover.current && !drag.current) {
        pos.current += SPEED * dt;
      }
      els.current.forEach((el, i) => {
        if (!el) return;
        const d = offset(i);
        el.style.transform = `rotate(${d * STEP}deg)`;
        el.style.opacity = String(Math.min(1, Math.max(0, (n / 2 - Math.abs(d)) * 4))); // hide the jump at the back of the wheel
        el.style.zIndex = String(10 - Math.round(Math.abs(d)));
      });
      raf = requestAnimationFrame(frame);
    };
    // only turn while on screen
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting) raf = requestAnimationFrame(frame);
    });
    io.observe(stage.current!);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [n, playing, stopped]);

  const bringToTop = (i: number) => {
    target.current = pos.current + offset(i);
  };
  const step = (dir: number) => {
    setPlaying(null);
    target.current = Math.round(target.current ?? pos.current) + dir;
  };
  const endDrag = () => {
    if (drag.current?.moved) {
      justDragged.current = true;
      setTimeout(() => (justDragged.current = false));
      target.current = Math.round(pos.current);
    }
    drag.current = null;
  };

  const control = 'w-11 h-11 border border-ink hover:bg-tag hover:border-tag hover:text-cream transition-colors text-lg cursor-pointer';

  return (
    <div className="relative left-1/2 -translate-x-1/2 w-screen select-none" role="region" aria-label="Videos and client quotes">
      <div
        ref={stage}
        className="video-wheel relative overflow-hidden cursor-grab active:cursor-grabbing"
        onMouseEnter={() => (hover.current = true)}
        onMouseLeave={() => (hover.current = false)}
        onPointerDown={(e) => {
          if ((e.target as HTMLElement).tagName === 'VIDEO') return; // leave the player's own controls alone
          drag.current = { x: e.clientX, pos: pos.current, moved: false };
          target.current = null;
        }}
        onPointerMove={(e) => {
          const s = drag.current;
          if (!s) return;
          const dx = e.clientX - s.x;
          if (!s.moved && Math.abs(dx) < 6) return;
          if (!s.moved) e.currentTarget.setPointerCapture(e.pointerId);
          s.moved = true;
          pos.current = s.pos - dx / (els.current[0]!.offsetWidth * 1.65);
        }}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <p
          aria-hidden="true"
          className="absolute inset-0 flex flex-col items-center justify-center font-display text-center leading-[1.05] text-[clamp(4.5rem,15vw,15rem)]"
        >
          <span>Real work</span>
          <span className="text-tag">Kind words</span>
        </p>

        {cards.map(({ video, quote }, i) => (
          <div key={i} ref={(el) => { els.current[i] = el; }} className="video-wheel-card shadow-lg">
            {video && playing === i ? (
              <video src={video.src} poster={video.poster} controls autoPlay playsInline onEnded={() => setPlaying(null)} className="w-full h-full object-cover bg-black" />
            ) : video ? (
              <button
                type="button"
                aria-label={`Play ${video.title}`}
                onFocus={(e) => e.currentTarget.matches(':focus-visible') && bringToTop(i)}
                onClick={() => {
                  if (justDragged.current) return;
                  bringToTop(i);
                  setPlaying(i);
                }}
                className="relative block w-full h-full cursor-pointer text-left"
              >
                <img src={video.poster} alt="" draggable={false} loading="lazy" className="w-full h-full object-cover" />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 pt-16 text-white text-sm bg-gradient-to-t from-black/80 to-transparent">
                  {video.title}
                  <span className="shrink-0 w-11 h-11 flex items-center justify-center bg-tag text-lg">▶&#xFE0E;</span>
                </span>
              </button>
            ) : (
              <figure className={`w-full h-full p-5 sm:p-6 flex flex-col justify-between ${i % 4 === 1 ? 'bg-white' : 'bg-blush'}`}>
                <blockquote className="text-[0.95rem] sm:text-lg leading-snug font-normal">“{quote!.quote}”</blockquote>
                <figcaption>
                  <span className="block font-display text-2xl">{quote!.name}</span>
                  <span className="text-sm">{quote!.business}</span>
                </figcaption>
              </figure>
            )}
          </div>
        ))}
      </div>

      <div className="mt-4 flex justify-center gap-3">
        <button type="button" aria-label="Previous card" onClick={() => step(-1)} className={control}>←</button>
        <button type="button" aria-label={stopped ? 'Start rotation' : 'Pause rotation'} onClick={() => setStopped(!stopped)} className={control}>
          {stopped ? '▶\uFE0E' : '❚❚'}
        </button>
        <button type="button" aria-label="Next card" onClick={() => step(1)} className={control}>→</button>
      </div>
    </div>
  );
};
