import React, { useEffect, useMemo, useState } from 'react';
import { Coverflow, CoverItem } from './Coverflow.tsx';
import { VideoWheel } from './VideoWheel.tsx';

interface Group {
  tab: string;
  ratio: number;
  fit: 'cover' | 'contain';
  title: string;
  badge: string;
  note: string;
  images: string[];
  alt: string;
}

const seq = (dir: string, names: (number | string)[]) => names.map((n) => `/work/${dir}/${n}.webp`);

const groups: Group[] = [
  {
    tab: 'Real estate',
    ratio: 4 / 5,
    fit: 'cover',
    title: 'Novelle: luxury real estate concept',
    badge: 'Concept work',
    note: 'Listing and brand posts for Novelle, a luxury real estate brand I invented to show how a property launch can look.',
    images: seq('novelle', [1, 2, 3, 4, 5, 6]),
    alt: 'Novelle real estate concept post',
  },
  {
    tab: 'Restaurants',
    ratio: 4 / 5,
    fit: 'cover',
    title: 'Restaurant content kit: Melio Bay',
    badge: 'Sample work',
    note: 'Opening, offer, new-menu and engagement posts in one consistent style, from a sample restaurant kit.',
    images: seq('melio', [1, 2, 3, 4, 5, 6]),
    alt: 'Melio Bay restaurant post',
  },
  {
    tab: 'Personal posters',
    ratio: 4 / 5,
    fit: 'contain',
    title: 'Personal poster designs',
    badge: 'Personal work',
    note: 'Editorial and poster experiments I make for myself.',
    images: seq('personal', [2, 3, 5, 6, 8]),
    alt: 'Personal poster design',
  },
  {
    tab: 'Pinterest',
    ratio: 2 / 3,
    fit: 'contain',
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

const videoItems: CoverItem[] = videos.map((v) => ({ type: 'video', src: v.src, poster: v.poster, title: v.title }));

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
  const [tab, setTab] = useState(0);
  const group = groups[tab];
  const posterItems = useMemo<CoverItem[]>(
    () => group.images.map((src, i) => ({ type: 'image', src, title: `${group.alt} ${i + 1}` })),
    [group],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <section id="work" className="py-12 px-4 sm:px-6 lg:px-8 scroll-mt-20">
    <div className="max-w-6xl mx-auto">
      <h2 className="font-display graffiti-heading text-5xl sm:text-7xl">
        Work <span className="text-tag">I've done</span>
      </h2>
      <p className="mt-2 text-slate-600 max-w-2xl">
        Posts, posters and videos, some for clients and some for the love of it. Pieces marked as concept or sample work are my own projects;
        client work is shown with permission.
      </p>

      <h3 className="mt-10 font-display text-4xl">Posts &amp; posters</h3>
      <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Work categories">
        {groups.map((g, k) => (
          <button
            key={g.tab}
            type="button"
            role="tab"
            aria-selected={k === tab}
            onClick={() => setTab(k)}
            className={`btn-tag px-4 py-2 border transition-colors cursor-pointer ${
              k === tab ? 'bg-ink text-white border-ink' : 'bg-white text-slate-700 border-slate-300 hover:border-slate-500'
            }`}
          >
            {g.tab}
          </button>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <span className="text-sm font-semibold text-slate-900">{group.title}</span>
        <span className="text-[10px] font-semibold uppercase tracking-wide bg-blush text-ink px-2 py-1">
          {group.badge}
        </span>
      </div>
      <p className="mt-1 text-sm text-slate-600 max-w-2xl">{group.note}</p>
      <div className="mt-4">
        <Coverflow items={posterItems} ratio={group.ratio} fit={group.fit} autoplay onOpen={(it) => setOpen({ src: it.src, alt: it.title })} />
      </div>

      <a
        href="https://uk.pinterest.com/tedkhalwale/"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block mt-8 text-sm font-semibold text-ink underline underline-offset-4"
      >
        See more on Pinterest
      </a>

      <h3 className="mt-12 font-display text-4xl">Videos &amp; kind words</h3>
      <p className="mt-1 text-sm text-slate-600">Property walkthroughs and promos, with a few words from Straten clients. Drag to spin, or press play on a video.</p>
      <div className="mt-4">
        <VideoWheel videos={videoItems} quotes={testimonials} />
      </div>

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
    </section>
  );
};
