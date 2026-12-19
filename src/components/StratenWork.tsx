import React, { useEffect, useState } from 'react';

interface Group {
  title: string;
  badge: string;
  note: string;
  images: string[];
  alt: string;
}

const seq = (dir: string, names: (number | string)[]) => names.map((n) => `/work/${dir}/${n}.webp`);

const groups: Group[] = [
  {
    title: 'Novelle: luxury real estate concept',
    badge: 'Concept work',
    note: 'Listing and brand posts for Novelle, a luxury real estate brand I invented to show how a property launch can look.',
    images: seq('novelle', [1, 2, 3, 4, 5, 6]),
    alt: 'Novelle real estate concept post',
  },
  {
    title: 'Restaurant content kit: Melio Bay',
    badge: 'Sample work',
    note: 'Opening, offer, new-menu and engagement posts in one consistent style, from a sample restaurant kit.',
    images: seq('melio', [1, 2, 3, 4, 5, 6]),
    alt: 'Melio Bay restaurant post',
  },
  {
    title: 'Personal poster designs',
    badge: 'Personal work',
    note: 'Editorial and poster experiments I make for myself.',
    images: seq('personal', [2, 3, 5, 6, 8]),
    alt: 'Personal poster design',
  },
  {
    title: 'From my Pinterest',
    badge: 'Personal work',
    note: 'A selection of the posters I share on Pinterest.',
    images: seq('pinterest', [1, 2, 3, 4, 5, 6, 7, 8, 9]),
    alt: 'Poster from Pinterest',
  },
];

const videos = [
  { src: '/work/video/property-2.mp4', poster: '/work/video/property-2.webp', title: 'Property video: 3-bedroom, Marina Bay Phase 2' },
  { src: '/work/video/property-3.mp4', poster: '/work/video/property-3.webp', title: 'Property video: 1-bedroom, Marina Bay Phase 2' },
  { src: '/work/video/straten-promo.mp4', poster: '/work/video/straten-promo.webp', title: 'Straten promo: social media management' },
];

const testimonials = [
  {
    quote:
      'Straten has been instrumental in helping us execute our social media and production. We highly recommend them to anyone looking for a company that delivers with creativity and precision.',
    name: 'Vivara Real Estate',
    business: '',
  },
  {
    quote:
      "I would highly recommend Straten Agency. They've been doing posters for us for the past 2 months and love their work, how flexible and creative they are. Superb work! Thank you Straten Agency.",
    name: 'Maureen Mutegi',
    business: 'Zoro Digital',
  },
  {
    quote:
      'The services are top notch. You are very creative, punctual, professional and you definitely deserve more jobs, more clients. Once more thank you, am a happy client.',
    name: 'Mariane Macharia',
    business: 'Dragon Farm Cultures',
  },
];

export const StratenWork: React.FC = () => {
  const [open, setOpen] = useState<{ src: string; alt: string } | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <div className="max-w-6xl mx-auto mt-16">
      <h3 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900">Work I've done with Straten</h3>
      <p className="mt-2 text-slate-600 max-w-2xl">
        Social content, property videos and design work. Pieces marked as concept or sample work are my own projects;
        client work is shown with permission.
      </p>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        {testimonials.map((t) => (
          <figure key={t.name} className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col">
            <blockquote className="text-slate-700 text-sm leading-relaxed flex-1">“{t.quote}”</blockquote>
            <figcaption className="mt-4 text-sm font-semibold text-[#053048]">
              {t.name}
              {t.business && <span className="block font-normal text-slate-500">{t.business}</span>}
            </figcaption>
          </figure>
        ))}
      </div>

      <h4 className="mt-12 text-lg font-bold text-slate-900">Video</h4>
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
        {videos.map((v) => (
          <figure key={v.src} className="rounded-2xl overflow-hidden bg-[#053048]">
            <video
              src={v.src}
              poster={v.poster}
              controls
              preload="none"
              playsInline
              className="w-full aspect-[9/16] object-cover bg-black"
            />
            <figcaption className="px-4 py-3 text-sm text-white/90">{v.title}</figcaption>
          </figure>
        ))}
      </div>

      {groups.map((g) => (
        <div key={g.title} className="mt-12">
          <div className="flex flex-wrap items-center gap-3">
            <h4 className="text-lg font-bold text-slate-900">{g.title}</h4>
            <span className="text-[10px] font-semibold uppercase tracking-wide bg-[#E8BAB1] text-[#053048] px-2 py-1 rounded-full">
              {g.badge}
            </span>
          </div>
          <p className="mt-1 text-sm text-slate-600 max-w-2xl">{g.note}</p>
          <div className="mt-4 flex gap-4 overflow-x-auto snap-x pb-3 -mx-4 px-4 sm:mx-0 sm:px-0">
            {g.images.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setOpen({ src, alt: `${g.alt} ${i + 1}` })}
                className="snap-start shrink-0 rounded-xl overflow-hidden border border-slate-200 bg-white hover:shadow-lg transition-shadow"
                aria-label={`View ${g.alt} ${i + 1} larger`}
              >
                <img
                  src={src}
                  alt={`${g.alt} ${i + 1}`}
                  loading="lazy"
                  decoding="async"
                  className="h-72 sm:h-80 w-auto block"
                />
              </button>
            ))}
          </div>
        </div>
      ))}

      <a
        href="https://uk.pinterest.com/tedkhalwale/"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block mt-8 text-sm font-semibold text-[#053048] underline underline-offset-4"
      >
        See more on Pinterest
      </a>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[100] bg-black/85 flex items-center justify-center p-4"
          onClick={() => setOpen(null)}
        >
          <button
            type="button"
            aria-label="Close image"
            className="absolute top-4 right-4 text-white text-3xl leading-none"
            onClick={() => setOpen(null)}
          >
            ×
          </button>
          <img src={open.src} alt={open.alt} className="max-h-full max-w-full rounded-lg" />
        </div>
      )}
    </div>
  );
};
