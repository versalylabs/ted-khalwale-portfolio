import React from 'react';
import { SkillItem } from '../types.ts';
import { masterSkills } from '../data/portfolioData.ts';

interface SkillsSectionProps {
  skills?: SkillItem[];
}

export const SkillsSection: React.FC<SkillsSectionProps> = ({ skills = masterSkills }) => {
  return (
    <section id="skills" className="relative py-20 bg-ink text-cream">
      <div className="halftone absolute inset-y-0 right-0 w-1/2 [mask-image:linear-gradient(to_left,#000,transparent)]" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-display misprint text-5xl sm:text-7xl text-center">Skills & Tools</h2>
        <p className="mt-4 mb-12 max-w-xl mx-auto text-center text-slate-200">
          Design, video and marketing work, plus the frameworks behind the websites and systems I build.
        </p>

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          {skills.map((skill) => (
            <li key={skill.name} className="bg-ink border border-cream/40 hover:border-tag transition-colors p-4">
              <div className="flex items-center justify-between gap-3 mb-3">
                <span className="font-display text-2xl">{skill.name}</span>
                <span className="text-xs text-blush shrink-0">{skill.percentage >= 85 ? 'Daily use' : 'Regular use'}</span>
              </div>
              <div
                className="h-2 bg-cream/15"
                role="progressbar"
                aria-valuenow={skill.percentage}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`${skill.name} proficiency`}
              >
                <div className="h-full bg-tag" style={{ width: `${skill.percentage}%` }} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
