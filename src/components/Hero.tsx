import React, { useEffect, useState } from 'react';
import { DeveloperProfile } from '../types.ts';

interface HeroProps {
  profile: DeveloperProfile;
  onViewWork: () => void;
  onOpenResume: () => void;
}

const DEFAULT_PORTRAIT = '/brand/portrait.webp';
const VERBS = ['create', 'craft', 'build'];

const TypedVerb: React.FC = () => {
  const [text, setText] = useState(VERBS[0]);
  const [target, setTarget] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const word = VERBS[target];
    const typing = word.startsWith(text);
    const t = setTimeout(
      () => {
        if (text === word) setTarget((target + 1) % VERBS.length);
        else setText(typing ? word.slice(0, text.length + 1) : text.slice(0, -1));
      },
      text === word ? 2200 : typing ? 150 : 90,
    );
    return () => clearTimeout(t);
  }, [text, target]);

  return (
    <>
      <span className="sr-only">create</span>
      <span aria-hidden="true" className="typed-verb">{text}</span>
    </>
  );
};

export const Hero: React.FC<HeroProps> = ({ profile, onViewWork, onOpenResume }) => {
  const portrait = profile.photoUrl || DEFAULT_PORTRAIT;
  const [glitching, setGlitching] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setGlitching(true), 5000);
    return () => clearInterval(t);
  }, []);

  const stats = [
    { value: `${profile.yearsExperience}+`, label: 'Years Experience' },
    { value: '20+', label: 'Systems Created' },
    { value: '2', label: 'Companies Founded' },
  ];

  return (
    <section id="home" className="relative overflow-hidden pt-8 pb-12 lg:pt-4">
      <div className="mx-auto max-w-[1300px] px-5 sm:px-8 xl:pl-24 xl:pr-12 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] gap-10 lg:gap-4 items-center">
        <div>
          <h1 className="font-display text-ink leading-[1.12] text-[clamp(3.1rem,14vw,6rem)] lg:text-[clamp(5rem,8.6vw,8rem)]">
            <span className="whitespace-nowrap">I <TypedVerb /> digital</span>{' '}
            <span className="block text-tag">experiences</span>
          </h1>
          <img
            src="/brand/underline.webp"
            alt=""
            width={438}
            height={40}
            className="animate-draw-in w-[60%] max-w-[440px] ml-[18%] mt-2 lg:-mt-3 xl:-mt-5 lg:ml-[26%]"
          />

          <p className="mt-7 lg:mt-14 text-base sm:text-xl leading-relaxed max-w-[42rem]">
            Hi, I'm {profile.name}.
            <br />
            {profile.bio}
          </p>

          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-[43rem]">
            <button
              onClick={onViewWork}
              className="btn-tag px-5 py-3 bg-ink text-cream border border-ink hover:bg-tag hover:border-tag transition-colors cursor-pointer"
            >
              Explore Creative Projects →
            </button>
            <button
              onClick={onOpenResume}
              className="btn-tag px-5 py-3 text-tag border border-ink hover:bg-ink hover:text-cream transition-colors cursor-pointer"
            >
              View Full CV
            </button>
          </div>

          <dl className="mt-8 grid grid-cols-3 gap-4 max-w-[43rem] text-center">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse justify-end">
                <dt className="text-xs sm:text-base">{s.label}</dt>
                <dd className="font-display text-4xl sm:text-5xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div
          className={`${glitching ? 'portrait-glitch ' : ''}relative w-[72%] max-w-[24rem] lg:w-full mx-auto`}
          onPointerEnter={() => setGlitching(true)}
          onAnimationEnd={() => setGlitching(false)}
        >
          <img
            src={portrait}
            alt={`Illustrated portrait of ${profile.name}`}
            width={826}
            height={1532}
            fetchPriority="high"
            className="portrait-base w-full h-auto"
          />
          {/* Drawn to line up with this portrait only, so skip it if the photo is changed in admin */}
          {portrait === DEFAULT_PORTRAIT && (
            <img src="/brand/portrait-glitch.webp" alt="" fetchPriority="low" className="portrait-color" />
          )}
        </div>
      </div>
    </section>
  );
};
