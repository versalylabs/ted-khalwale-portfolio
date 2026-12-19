import React from 'react';

export const VillageBackground: React.FC = () => (
  <div
    className="print:hidden fixed inset-0 -z-10 pointer-events-none bg-cover bg-[30%_center] opacity-[0.13] mix-blend-multiply"
    style={{ backgroundImage: 'url(/brand/village.webp)' }}
    aria-hidden="true"
  />
);
