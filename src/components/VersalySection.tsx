import React, { useState } from 'react';
import { Project } from '../types.ts';

interface VersalySectionProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
  onOpenContact: () => void;
}

// Which industry each VersalyLabs system is for, in display order
const industries: [projectId: string, industry: string][] = [
  ['dukaset', 'Local shops'],
  ['versandry', 'Laundries'],
  ['melio-rms', 'Restaurants'],
  ['mylkio', 'Dairy farms'],
  ['versaly-crm', 'Sales teams'],
];

const facts = [
  { value: '2026', label: 'Founded in Nairobi' },
  { value: '4 pages', label: 'Live on Dukaset, our local marketplace, as of December 2026' },
  { value: 'In pilot', label: 'Versandry, with its first Nairobi laundry' },
];

const foundation = [
  {
    title: 'Works when the internet drops',
    text: 'Orders, payments and milk records are saved on the phone and sent when the connection returns.',
    where: 'Versandry, Melio, Mylkio',
  },
  {
    title: 'M-Pesa and cash',
    text: 'Payments are recorded the way Kenyan businesses take them, with checks on codes and the cash drawer.',
    where: 'Versandry, Melio',
  },
  {
    title: 'Everyone gets their own access',
    text: 'Owners, managers and staff each see what their job needs, and sensitive actions carry a name.',
    where: 'Versandry, Melio, Versaly CRM',
  },
  {
    title: 'Made for the phone first',
    text: 'Short steps on a small screen, because the shop counter and the cowshed rarely have a laptop.',
    where: 'Versandry, Mylkio',
  },
];

export const VersalySection: React.FC<VersalySectionProps> = ({ projects, onSelectProject, onOpenContact }) => {
  const systems = industries.flatMap(([id, industry]) => {
    const project = projects.find((p) => p.id === id);
    return project ? [{ project, industry }] : [];
  });
  const [active, setActive] = useState(0);
  const shown = systems[active]?.project;

  return (
    <div id="versalylabs" className="relative overflow-hidden mt-16 scroll-mt-24 bg-white border border-ink px-6 sm:px-12 py-10 sm:py-12 shadow-xl">
      <div className="halftone hidden sm:block absolute inset-y-0 right-0 w-1/2 [mask-image:linear-gradient(to_bottom_left,#000,transparent_45%)]" aria-hidden="true" />
      <div className="relative">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-indigo-600">
            <span className="w-1.5 h-1.5 rounded-full bg-tag" />
            Software
          </span>
          <h3 className="mt-4 font-display misprint text-5xl sm:text-7xl">VersalyLabs</h3>
          <p className="mt-4 text-lg leading-relaxed">
            The software company I co-founded. Each system is built around how one kind of business really runs, and all of them share
            the same foundation, so what gets solved for a laundry also helps a restaurant or a dairy farm.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {facts.map((f) => (
            <div key={f.label} className="border border-ink bg-cream p-5">
              <div className="text-4xl font-display text-tag">{f.value}</div>
              <div className="text-sm mt-1">{f.label}</div>
            </div>
          ))}
        </div>

        {shown && (
          <>
            <h4 className="mt-10 text-3xl font-display">Who it's for</h4>
            <div className="mt-4 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              <ul className="border-t border-ink">
                {systems.map(({ project, industry }, i) => (
                  <li key={project.id} className="border-b border-ink">
                    <button
                      type="button"
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      onClick={() => onSelectProject(project)}
                      className={`group w-full flex items-center gap-4 py-4 px-3 text-left cursor-pointer transition-colors hover:bg-ink hover:text-cream ${
                        i === active ? 'lg:bg-ink lg:text-cream' : ''
                      }`}
                    >
                      <img
                        src={project.imageUrl}
                        alt=""
                        loading="lazy"
                        className="lg:hidden w-20 h-16 shrink-0 object-cover object-top border border-ink"
                      />
                      <span className="flex-1 min-w-0">
                        <span className="block font-display text-3xl leading-tight">{industry}</span>
                        <span className="block text-sm">
                          {project.title.split(' — ')[0]} · {project.status}
                        </span>
                      </span>
                      <span aria-hidden="true" className="text-xl">→</span>
                    </button>
                  </li>
                ))}
              </ul>
              <div className="hidden lg:block">
                {/* All stacked so they are loaded before the first hover */}
                <div className="grid rotate-1 border border-ink bg-cream">
                  {systems.map(({ project }, i) => (
                    <img
                      key={project.id}
                      src={project.imageUrl}
                      alt={`${project.title} screenshot`}
                      loading="lazy"
                      className={`[grid-area:1/1] w-full aspect-[4/3] object-cover object-top ${
                        i === active ? 'animate-draw-in [animation-delay:0s]!' : 'invisible'
                      }`}
                    />
                  ))}
                </div>
                <p className="mt-6 min-h-12">{shown.tagline}</p>
              </div>
            </div>
          </>
        )}

        <h4 className="mt-10 text-3xl font-display">The shared foundation</h4>
        <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {foundation.map((f) => (
            <li key={f.title} className="border border-ink bg-white p-6">
              <h5 className="font-display text-2xl">{f.title}</h5>
              <p className="mt-2 text-sm">{f.text}</p>
              <p className="mt-3 text-xs font-semibold text-indigo-600">In {f.where}</p>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={onOpenContact}
            className="btn-tag px-6 py-3 bg-ink text-cream hover:bg-tag transition-colors cursor-pointer"
          >
            Talk about a system
          </button>
          <a
            href="https://dukaset.versalylabs.co.ke"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-tag px-6 py-3 text-tag border border-ink hover:bg-ink hover:text-cream transition-colors"
          >
            Visit Dukaset
          </a>
        </div>
      </div>
    </div>
  );
};
