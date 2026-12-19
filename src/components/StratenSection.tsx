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
      <div className="rounded-[2rem] overflow-hidden bg-[#053048] text-white px-6 sm:px-12 py-12 sm:py-16 shadow-xl">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-[#E8BAB1]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E8BAB1]" />
            Design &amp; Marketing
          </span>
          <h2 className="mt-4 text-3xl sm:text-5xl font-extrabold font-display leading-tight">
            Straten Agency
          </h2>
          <p className="mt-4 text-lg text-white/80 leading-relaxed">
            A Nairobi studio I founded that makes social media content for restaurants, cafés, food businesses and other
            small businesses. You send a logo, some photos and a 2-minute voice note; we send back a month of designed
            posts, captions and a posting calendar, at a fixed price. When you'd rather not post it yourself, we run the
            page for you.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {facts.map((f) => (
            <div key={f.label} className="rounded-2xl border border-white/15 bg-white/5 p-5">
              <div className="text-2xl font-extrabold font-display text-[#E8BAB1]">{f.value}</div>
              <div className="text-sm text-white/70 mt-1">{f.label}</div>
            </div>
          ))}
        </div>

        <h3 className="mt-12 text-xl font-bold">Content kits</h3>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
          {kits.map((k) => (
            <div key={k.name} className="rounded-2xl bg-white text-slate-800 p-6 flex flex-col">
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-bold text-[#053048]">{k.name}</h4>
                {k.tag && (
                  <span className="text-[10px] font-semibold uppercase tracking-wide bg-[#E8BAB1] text-[#053048] px-2 py-1 rounded-full">
                    {k.tag}
                  </span>
                )}
              </div>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                {k.items.map((i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-[#053048]">✓</span>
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

        <h3 className="mt-12 text-xl font-bold">What we promise</h3>
        <ul className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
          {guarantees.map((g) => (
            <li key={g} className="rounded-2xl border border-white/15 bg-white/5 p-5 text-sm text-white/90">
              {g}
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm text-white/60">
          We guarantee what we control: deadlines and deliverables. We don't promise followers, sales or leads.
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-full bg-[#E8BAB1] text-[#053048] font-semibold hover:bg-white transition-colors"
          >
            Chat on WhatsApp
          </a>
          <a
            href="https://straten-agency-site.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-full border border-white/30 font-semibold hover:bg-white/10 transition-colors"
          >
            Visit the Straten site
          </a>
          <a
            href="https://instagram.com/straten_agency"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-full border border-white/30 font-semibold hover:bg-white/10 transition-colors"
          >
            @straten_agency
          </a>
        </div>
      </div>
      <StratenWork />
    </div>
  </section>
);
