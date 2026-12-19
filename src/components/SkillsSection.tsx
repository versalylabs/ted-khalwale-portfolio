import React, { useEffect, useRef } from 'react';
import { SkillItem } from '../types.ts';
import { masterSkills } from '../data/portfolioData.ts';

interface SkillsSectionProps {
  skills?: SkillItem[];
}

export const SkillsSection: React.FC<SkillsSectionProps> = ({ skills = masterSkills }) => {
  const list = useRef<HTMLUListElement>(null);

  // Each bar is painted in as it travels up the lower part of the screen
  useEffect(() => {
    const bars = [...list.current!.querySelectorAll<HTMLElement>('.paint-bar')];
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      bars.forEach((bar) => bar.style.setProperty('--p', '1'));
      return;
    }
    let raf = 0;
    const paint = () => {
      raf = 0;
      const vh = window.innerHeight;
      bars.map((bar) => bar.getBoundingClientRect().top).forEach((top, i) => {
        const p = Math.min(1, Math.max(0, (vh * 0.95 - top) / (vh * 0.4)));
        bars[i].style.setProperty('--p', String(Math.round(p * 30) / 30)); // stepped, like the rest of the motion
        bars[i].classList.toggle('is-full', p === 1);
      });
    };
    const onScroll = () => {
      raf ||= requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [skills]);

  return (
    <section id="skills" className="relative py-16 bg-ink text-cream">
      <div className="halftone absolute inset-y-0 right-0 w-1/2 [mask-image:linear-gradient(to_left,#000,transparent)]" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-display misprint text-5xl sm:text-7xl text-center">Skills & Tools</h2>
        <p className="mt-4 mb-10 max-w-xl mx-auto text-center text-slate-200">
          Design, video and marketing work, plus the frameworks behind the websites and systems I build.
        </p>

        <ul ref={list} className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          {skills.map((skill) => (
            <li key={skill.name} className="bg-ink border border-cream/40 hover:border-tag transition-colors p-4">
              <div className="flex items-center justify-between gap-3 mb-3">
                <span className="font-display text-2xl">{skill.name}</span>
                <span className="text-xs text-blush shrink-0">{skill.percentage >= 85 ? 'Daily use' : 'Regular use'}</span>
              </div>
              <div
                className="paint-bar"
                role="progressbar"
                aria-valuenow={skill.percentage}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`${skill.name} proficiency`}
              >
                <div className="paint-fill" style={{ width: `calc(var(--p) * ${skill.percentage}%)` }} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
