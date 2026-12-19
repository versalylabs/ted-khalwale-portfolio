import React from 'react';

const items = [
  'Ted Khalwale',
  'Brand & Social Content',
  'Poster Design',
  'Video Editing',
  'Marketing',
  'Websites & Web Apps',
  'Business Software',
  'Making Things People Remember',
];

export const CreativeMarquee: React.FC = () => (
  <div className="relative w-full overflow-hidden py-6">
    <div className="-rotate-1 scale-[1.02] bg-ink text-cream py-3">
      <div className="animate-marquee items-center whitespace-nowrap">
        {[0, 1].map((loop) => (
          <div key={loop} className="flex items-center" aria-hidden={loop === 1}>
            {items.map((item) => (
              <span key={item} className="flex items-center font-display text-2xl">
                <span className="px-6">{item}</span>
                <span className="text-tag">✗</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  </div>
);
