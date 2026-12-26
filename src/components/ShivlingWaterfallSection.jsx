import React from 'react';
import shivlingWaterfall from '../assets/shivling-waterfall.webp';
import { ArchPhoto, Reveal } from './Shared';
import { StarDivider } from './VideoOrnaments';
import { WEDDING_DATA } from '../data/weddingData';

export default function ShivlingWaterfallSection() {
  const { shivShloka } = WEDDING_DATA;
  return (
    <section aria-label="Prayer to Lord Shiva" className="relative -mt-px w-full overflow-hidden bg-gradient-to-b from-[#a99fd2] via-[#cfc3e6] to-[#f6eaf0] px-5 pt-4 pb-24 sm:px-8 sm:pb-32">
      <div className="mx-auto grid max-w-[70rem] items-center gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] md:gap-10 lg:gap-20">
        <Reveal className="mx-auto w-full max-w-[min(31.25rem,72svh)]">
          <ArchPhoto
            src={shivlingWaterfall}
            alt="Shivling wrapped by a golden serpent above a waterfall, with Trishul and Damru"
            imgClassName="object-[50%_40%]"
          />
        </Reveal>
        <Reveal delay={0.12} className="text-center">
          <div className="font-devanagari text-[clamp(1.3rem,2.5vw,2rem)] leading-[1.75] font-semibold text-[#27307f]">
            {shivShloka.lines.map((l) => (
              <p key={l}>{l}</p>
            ))}
          </div>
          <StarDivider className="mx-auto my-7 h-5 w-full max-w-[23.75rem]" />
          <p className="font-garamond mx-auto max-w-[36ch] text-[clamp(1.2rem,1.7vw,1.45rem)] leading-relaxed text-balance text-[#42406f] italic">
            {shivShloka.meaning}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
