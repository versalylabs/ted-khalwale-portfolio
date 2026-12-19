import React from 'react';
import { StratenWork } from './StratenWork.tsx';

const kits = [
  {
    name: 'Starter Kit',
    items: ['10 designed posts', 'Captions and hashtags', 'Posting calendar', '1 revision round'],
  },
  {
    name: '30-Day Content Kit',
    tag: 'Most popular',
    items: [
      '20 designed posts, about 5 a week',
      'Captions in English and Kiswahili',
      'Posting calendar and 4 content themes',
      '2 revision rounds',
    ],
  },
  {
    name: 'Content + Video Kit',
    items: ['Everything in the 30-Day Kit', '5 story designs', '3 short video edits from your footage'],
  },
];

const facts = [
  { value: 'Aug 2024', label: 'Started trading' },
  { value: 'Feb 2026', label: 'Incorporated as Straten Agency Limited' },
  { value: '7 days', label: 'Working days to deliver a kit' },
];

const guarantees = [
  'First 3 designs in 2 working days, or your deposit back',
  'The full kit previewed within 7 working days',
  'On time, or 20% back',
];

const whatsapp =
  'https://wa.me/254788943039?text=' + encodeURIComponent("Hi Straten, I'd like to know more about your packages");

export const StratenSection: React.FC = () => (
  <section id="straten" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 scroll-mt-20">
    <div className="max-w-6xl mx-auto">
      <h2 className="font-display graffiti-heading text-5xl sm:text-7xl mb-10">
        Companies <span className="text-tag">I founded</span>
      </h2>
      <div className="relative overflow-hidden bg-ink text-white px-6 sm:px-12 py-12 sm:py-16 shadow-xl">
        <div className="halftone absolute inset-y-0 right-0 w-1/2 [mask-image:linear-gradient(to_left,#000,transparent)]" aria-hidden="true" />
        <div className="relative max-w-3xl">
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-blush">
            <span className="w-1.5 h-1.5 rounded-full bg-blush" />
            Design &amp; Marketing
          </span>
          <h3 className="mt-4 font-display misprint text-5xl sm:text-7xl">
            Straten Agency
          </h3>
          <p className="mt-4 text-lg text-white/80 leading-relaxed">
            A Nairobi studio I founded that makes social media content for restaurants, cafés, food businesses and other
            small businesses. You send a logo, some photos and a 2-minute voice note; we send back a month of designed
            posts, captions and a posting calendar, at a fixed price. When you'd rather not post it yourself, we run the
            page for you.
          </p>
        </div>

        <div className="relative mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {facts.map((f) => (
            <div key={f.label} className="rounded-2xl border border-white/30 bg-ink p-5">
              <div className="text-4xl font-display text-blush">{f.value}</div>
              <div className="text-sm text-white/70 mt-1">{f.label}</div>
            </div>
          ))}
        </div>

        <h4 className="relative mt-12 text-3xl font-display">Content kits</h4>
        <div className="relative mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
          {kits.map((k) => (
            <div key={k.name} className="rounded-2xl bg-white text-slate-800 p-6 flex flex-col">
              <div className="flex items-center justify-between gap-2">
                <h5 className="font-display text-2xl text-ink">{k.name}</h5>
                {k.tag && (
                  <span className="text-[10px] font-semibold uppercase tracking-wide bg-blush text-ink px-2 py-1">
                    {k.tag}
                  </span>
                )}
              </div>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                {k.items.map((i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-ink">✓</span>
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-white/70">
          Also available: managed social media, menu design, flyers, logos and brand kits, company profiles and simple
          websites.
        </p>

        <h4 className="relative mt-12 text-3xl font-display">What we promise</h4>
        <ul className="relative mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
          {guarantees.map((g) => (
            <li key={g} className="rounded-2xl border border-white/30 bg-ink p-5 text-sm text-white/90">
              {g}
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm text-white/60">
          We guarantee what we control: deadlines and deliverables. We don't promise followers, sales or leads.
        </p>

        <div className="relative mt-10 flex flex-wrap gap-3">
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-tag px-6 py-3 bg-blush text-ink hover:bg-white transition-colors"
          >
            Chat on WhatsApp
          </a>
          <a
            href="https://straten-agency-site.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-tag px-6 py-3 border border-white/30 hover:bg-white/10 transition-colors"
          >
            Visit the Straten site
          </a>
          <a
            href="https://instagram.com/straten_agency"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-tag px-6 py-3 border border-white/30 hover:bg-white/10 transition-colors"
          >
            @straten_agency
          </a>
        </div>
      </div>

      <div className="card-ink mt-8 px-6 sm:px-12 py-10 sm:py-12">
        <span className="text-xs font-semibold tracking-widest uppercase text-indigo-600">Software</span>
        <h3 className="mt-2 font-display text-5xl sm:text-7xl">VersalyLabs</h3>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed">
          Adaptable business software for specific industries, built on one shared foundation of design and engineering:
          restaurants, laundries, local commerce, dairy farming and sales teams.
        </p>
        <a
          href="#projects"
          className="btn-tag inline-block mt-6 px-6 py-3 text-tag border border-ink hover:bg-ink hover:text-cream transition-colors"
        >
          See the systems →
        </a>
      </div>

      <StratenWork />
    </div>
  </section>
);
