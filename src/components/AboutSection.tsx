import React from 'react';
import { DeveloperProfile } from '../types.ts';
import { Globe, Briefcase, LayoutDashboard, Cpu, Palette, Clapperboard, Megaphone } from 'lucide-react';

interface AboutSectionProps {
  profile: DeveloperProfile;
  onOpenResume: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ profile, onOpenResume }) => {
  const renderFocusIcon = (iconName: string, isDark: boolean) => {
    const iconClass = isDark ? "w-5 h-5 text-white" : "w-5 h-5 text-slate-800";
    switch (iconName) {
      case 'palette':
        return <Palette className={iconClass} />;
      case 'video':
        return <Clapperboard className={iconClass} />;
      case 'megaphone':
        return <Megaphone className={iconClass} />;
      case 'globe':
        return <Globe className={iconClass} />;
      case 'briefcase':
        return <Briefcase className={iconClass} />;
      case 'layout-dashboard':
        return <LayoutDashboard className={iconClass} />;
      case 'cpu':
      default:
        return <Cpu className={iconClass} />;
    }
  };

  return (
    <section id="about" className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Pill, Heading, Narrative & Resume Button */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
            

            {/* Heading */}
            <h2 className="font-display graffiti-heading text-5xl sm:text-6xl leading-[1.1]">
              Creative work and software that{' '}
              <span className="text-tag">people remember</span>
            </h2>

            {/* Narrative description */}
            <p className="text-base text-slate-600 leading-relaxed font-normal">
              {profile.aboutDescription}
            </p>

            <div className="pt-2 flex flex-wrap gap-4">
              <button
                onClick={onOpenResume}
                className="btn-tag px-6 py-3 text-tag border border-ink hover:bg-ink hover:text-cream transition-colors cursor-pointer"
              >
                View Full Curriculum Vitae
              </button>
            </div>

            <div className="pt-4 border-t border-slate-200 text-xs font-mono text-slate-600 space-y-2">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-slate-900">Location:</span>
                <span className="text-slate-700">{profile.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-slate-900">Availability:</span>
                <span className="text-emerald-700 font-medium flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  Open for new projects & contract roles
                </span>
              </div>
            </div>

          </div>

          {/* Right Column: 4 Core Capability & Focus Cards (Matching Reference 1) */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {profile.focusAreas.map((area, idx) => {
                // Card 2 is inverted dark (Reference 1 style) for striking visual rhythm
                const isDark = idx === 1;

                return (
                  <div 
                    key={area.id}
                    className={`card-ink p-6 flex flex-col justify-between group ${
                      isDark
                        ? '!bg-ink text-white'
                        : 'text-slate-900'
                    }`}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${
                          isDark 
                            ? 'bg-white/10 border border-white/15' 
                            : 'bg-slate-100 border border-slate-200'
                        }`}>
                          {renderFocusIcon(area.icon, isDark)}
                        </div>
                        <span className={`text-[11px] font-mono font-bold tracking-wider ${
                          isDark ? 'text-slate-400' : 'text-slate-600'
                        }`}>
                          0{idx + 1}
                        </span>
                      </div>

                      <div>
                        <h3 className={`font-display text-3xl transition-colors ${
                          isDark ? 'text-white' : 'text-slate-900 group-hover:text-indigo-600'
                        }`}>
                          {area.title}
                        </h3>
                        <div className={`text-xs font-mono mt-1 ${
                          isDark ? 'text-indigo-300' : 'text-indigo-600'
                        }`}>
                          {area.subtitle}
                        </div>
                      </div>

                      <p className={`text-sm leading-relaxed ${
                        isDark ? 'text-slate-300' : 'text-slate-600'
                      }`}>
                        {area.description}
                      </p>
                    </div>

                    <div className={`pt-4 mt-5 flex flex-wrap gap-1.5 border-t ${
                      isDark ? 'border-white/10' : 'border-slate-100'
                    }`}>
                      {area.technologies.map((tech) => (
                        <span 
                          key={tech}
                          className={`text-[10px] font-mono px-2 py-0.5 rounded-md ${
                            isDark 
                              ? 'bg-white/10 text-slate-200 border border-white/10' 
                              : 'bg-slate-100 text-slate-700 border border-slate-200'
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
