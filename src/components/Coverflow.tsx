import React, { useCallback, useEffect, useRef, useState } from 'react';

export interface CoverItem {
  type: 'image' | 'video';
  src: string; // image file, or video file
  poster?: string; // video poster
  title: string;
}

interface CoverflowProps {
  items: CoverItem[];
  /** Card width/height ratio, e.g. 4/5 for posters or 9/16 for reels */
  ratio?: number;
  fit?: 'cover' | 'contain';
  autoplay?: boolean;
  onOpen?: (item: CoverItem) => void;
}

const reduceMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const Coverflow: React.FC<CoverflowProps> = ({ items, ratio = 4 / 5, fit = 'cover', autoplay = false, onOpen }) => {
  const n = items.length;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [touched, setTouched] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const drag = useRef({ x: 0, moved: false });

  const go = useCallback((to: number) => setIndex(((to % n) + n) % n), [n]);

  // reset when the set of items changes (category switch)
  useEffect(() => setIndex(0), [items]);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!autoplay || paused || touched || !inView || reduceMotion()) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % n), 3800);
    return () => clearInterval(t);
  }, [autoplay, paused, touched, inView, n]);

  const step = (dir: number) => {
    setTouched(true);
    go(index + dir);
  };

  const cw = 'clamp(180px, 54vw, 280px)';
  const active = items[index];

  return (
    <div className="select-none">
      <div
        ref={stage}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Work gallery"
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1);
          if (e.key === 'ArrowLeft') step(-1);
        }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onPointerDown={(e) => {
          drag.current = { x: e.clientX, moved: false };
        }}
        onPointerUp={(e) => {
          const dx = e.clientX - drag.current.x;
          if (Math.abs(dx) > 40) {
            drag.current.moved = true;
            step(dx < 0 ? 1 : -1);
          }
        }}
        className="relative overflow-hidden rounded-[2rem] bg-[#053048] outline-none focus-visible:ring-2 focus-visible:ring-[#E8BAB1] py-10 sm:py-14"
        style={{ ['--cw' as string]: cw, touchAction: 'pan-y' }}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{ background: 'radial-gradient(60% 55% at 50% 45%, rgba(232,186,177,0.28), transparent 70%)' }}
        />
        <div
          className="relative mx-auto"
          style={{ height: `calc(var(--cw) / ${ratio})`, perspective: '1300px', transformStyle: 'preserve-3d' }}
        >
          {items.map((it, i) => {
            let d = i - index;
            if (d > n / 2) d -= n;
            if (d < -n / 2) d += n;
            const a = Math.abs(d);
            const isActive = d === 0;
            return (
              <div
                key={it.src}
                aria-hidden={!isActive}
                onClick={() => {
                  if (drag.current.moved) return (drag.current.moved = false);
                  if (!isActive) return step(d);
                  if (it.type === 'image') onOpen?.(it);
                }}
                className={`absolute left-1/2 top-0 rounded-2xl overflow-hidden bg-black shadow-2xl ring-1 ring-white/20 ${
                  isActive && it.type === 'image' ? 'cursor-zoom-in' : !isActive ? 'cursor-pointer' : ''
                } ${reduceMotion() ? '' : 'transition-all duration-700 ease-[cubic-bezier(.22,.8,.2,1)]'}`}
                style={{
                  width: 'var(--cw)',
                  aspectRatio: String(ratio),
                  marginLeft: 'calc(var(--cw) / -2)',
                  transform: `translateX(calc(var(--cw) * ${0.64 * d})) translateZ(${-a * 140}px) rotateY(${-d * 30}deg) scale(${1 - a * 0.06})`,
                  opacity: a > 2 ? 0 : 1 - a * 0.22,
                  filter: isActive ? 'none' : 'brightness(0.65)',
                  zIndex: 10 - a,
                  pointerEvents: a > 2 ? 'none' : 'auto',
                }}
              >
                {it.type === 'video' && isActive ? (
                  <video
                    key={it.src}
                    src={it.src}
                    poster={it.poster}
                    controls
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover bg-black"
                  />
                ) : (
                  <img
                    src={it.type === 'video' ? it.poster : it.src}
                    alt={it.title}
                    draggable={false}
                    loading="lazy"
                    decoding="async"
                    className={`w-full h-full ${fit === 'cover' ? 'object-cover' : 'object-contain bg-[#0a3f5c]'}`}
                  />
                )}
                {it.type === 'video' && !isActive && (
                  <span className="absolute inset-0 flex items-center justify-center text-white/90 text-4xl">▶&#xFE0E;</span>
                )}
              </div>
            );
          })}
        </div>

        <div className="relative mt-8 flex items-center justify-center gap-5 text-white">
          <button
            type="button"
            aria-label="Previous"
            onClick={() => step(-1)}
            className="w-11 h-11 rounded-full border border-white/30 hover:bg-white/10 transition-colors text-lg cursor-pointer"
          >
            ←
          </button>
          <div className="min-w-[8rem] text-center">
            <div className="text-xs font-mono tracking-widest text-[#E8BAB1]">
              {String(index + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
            </div>
            <div className="mt-1 text-sm text-white/85 max-w-[16rem] mx-auto" aria-live="polite">
              {active.title}
            </div>
          </div>
          <button
            type="button"
            aria-label="Next"
            onClick={() => step(1)}
            className="w-11 h-11 rounded-full border border-white/30 hover:bg-white/10 transition-colors text-lg cursor-pointer"
          >
            →
          </button>
        </div>

        <div className="relative mt-4 flex justify-center gap-1.5">
          {items.map((it, i) => (
            <button
              key={it.src}
              type="button"
              aria-label={`Go to ${i + 1}`}
              onClick={() => {
                setTouched(true);
                go(i);
              }}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${i === index ? 'w-6 bg-[#E8BAB1]' : 'w-1.5 bg-white/30'}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export interface Quote {
  quote: string;
  name: string;
  business: string;
}

export const QuoteSlider: React.FC<{ quotes: Quote[] }> = ({ quotes }) => {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = quotes.length;

  useEffect(() => {
    if (paused || reduceMotion()) return;
    const t = setInterval(() => setI((x) => (x + 1) % n), 7000);
    return () => clearInterval(t);
  }, [paused, n]);

  return (
    <div
      className="relative rounded-[2rem] bg-white border border-slate-200 px-6 sm:px-14 py-10 sm:py-14 overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Client testimonials"
    >
      <span aria-hidden className="absolute -top-4 left-6 sm:left-10 text-[9rem] leading-none font-display text-[#E8BAB1]/60 select-none">
        “
      </span>
      <div className="relative grid">
        {quotes.map((q, k) => (
          <figure
            key={q.name}
            aria-hidden={k !== i}
            className={`col-start-1 row-start-1 transition-all duration-700 ${
              k === i ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3 pointer-events-none'
            }`}
          >
            <blockquote className="text-xl sm:text-2xl font-display font-semibold text-[#053048] leading-snug">{q.quote}</blockquote>
            <figcaption className="mt-6 text-sm font-semibold text-slate-800">
              {q.name}
              {q.business && <span className="font-normal text-slate-500"> · {q.business}</span>}
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="relative mt-8 flex items-center gap-2">
        {quotes.map((q, k) => (
          <button
            key={q.name}
            type="button"
            aria-label={`Show testimonial ${k + 1}`}
            onClick={() => setI(k)}
            className={`h-1.5 rounded-full transition-all cursor-pointer ${k === i ? 'w-8 bg-[#053048]' : 'w-2 bg-slate-300'}`}
          />
        ))}
      </div>
    </div>
  );
};
