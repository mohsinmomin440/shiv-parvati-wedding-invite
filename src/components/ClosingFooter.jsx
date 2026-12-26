import React from 'react';
import closingShivParvati from '../assets/closing-shiv-parvati.webp';
import { Reveal } from './Shared';
import { StarDivider } from './VideoOrnaments';
import { WEDDING_DATA } from '../data/weddingData';

export default function ClosingFooter() {
  const { groom, bride, heroDate, closing } = WEDDING_DATA;
  return (
    <footer className="relative -mt-px w-full overflow-hidden bg-[#262c66] text-center">
      <div className="relative h-[80svh] w-full sm:h-auto sm:max-h-[125svh] sm:aspect-[1344/756]">
        <img
          src={closingShivParvati}
          alt="Lord Shiva and Goddess Parvati seated together, looking towards Kedarnath temple"
          loading="lazy"
          className="h-full w-full object-cover object-[32%_50%]"
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[22%] bg-gradient-to-b from-[#d3c8ea] to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[24%] bg-gradient-to-t from-[#262c66] via-[#262c66]/60 to-transparent" />
      </div>
      <Reveal className="relative px-5 pt-6 pb-24 text-[#fdf3dc] sm:pb-16">
        <p className="font-garamond mx-auto max-w-[34ch] text-[clamp(1.2rem,1.9vw,1.5rem)] leading-snug text-balance">{closing.message}</p>
        <p className="font-gilda mt-6 text-[clamp(2.3rem,5vw,3.8rem)] leading-tight">
          {groom.firstName} <span className="font-script text-[#f2cf84]">&amp;</span> {bride.firstName}
        </p>
        <StarDivider className="mx-auto mt-4 h-5 w-full max-w-[22.5rem]" />
        <p className="font-garamond mt-4 text-lg">{heroDate.day} {heroDate.monthYear}</p>
      </Reveal>
    </footer>
  );
}
