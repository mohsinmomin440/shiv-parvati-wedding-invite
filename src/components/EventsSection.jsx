import React from 'react';
import { motion } from 'framer-motion';
import kedarnathBanner from '../assets/kedarnath-banner.webp';
import { EventArchFrame, GoldMountainSketch, MiniTrishul } from './VideoOrnaments';
import { Reveal } from './Shared';
import { WEDDING_DATA } from '../data/weddingData';

function EventCard({ event, onClick, index }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      initial={{ opacity: 0, y: 44 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8 }}
      aria-label={`${event.title}, view venue on the map`}
      className="@container relative w-full max-w-[20.625rem] cursor-pointer rounded-[40px] outline-none drop-shadow-[0_16px_24px_rgba(60,40,120,0.3)] focus-visible:ring-4 focus-visible:ring-[#f5d58f]/80"
      style={{ aspectRatio: '360 / 542' }}
    >
      <EventArchFrame className="absolute inset-0 h-full w-full" />
      <div className="absolute inset-0 flex flex-col items-center px-[10%] pt-[21cqw] text-center">
        <MiniTrishul className="h-[23cqw]" />
        <h3 className="font-garamond mt-[4cqw] text-[10cqw] leading-tight font-semibold whitespace-nowrap text-[#8a2f22]">{event.title}</h3>
        <span className="mt-[3.5cqw] h-px w-[42%] bg-gradient-to-r from-transparent via-[#b9812c] to-transparent" />
        <div className="font-garamond mt-[4cqw] space-y-[0.8cqw] text-[6.6cqw] leading-snug text-[#4f3822]">
          <p className="font-semibold">{event.date}</p>
          <p>{event.time}</p>
          <p>{event.location}</p>
        </div>
        <p className="font-garamond mt-[3.5cqw] text-[5.8cqw] font-semibold text-[#2b3a9c] underline decoration-[#c9933a] underline-offset-4">View on map</p>
      </div>
      <GoldMountainSketch className="absolute bottom-[9%] left-[17%] w-[66%] opacity-70" />
    </motion.button>
  );
}

export default function EventsSection({ onSelectVenue }) {
  const { eventsHeading, events } = WEDDING_DATA;

  const handleCardClick = (mapTabId) => {
    onSelectVenue?.(mapTabId);
    document.getElementById('venue-map')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="events" className="relative -mt-px w-full overflow-hidden bg-[linear-gradient(to_bottom,#9d93cd_130vw,#8f82c6_calc(130vw+500px),#a99fd2)] sm:bg-[linear-gradient(to_bottom,#9d93cd_60vw,#8f82c6_calc(60vw+500px),#a99fd2)]">
      <div className="relative aspect-[4/5] w-full sm:max-h-[125svh] sm:aspect-[1344/756]">
        <img
          src={kedarnathBanner}
          alt="Kedarnath temple in the snowy Himalayas with Nandi"
          loading="lazy"
          className="h-full w-full object-cover object-[86%_50%]"
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[16%] bg-gradient-to-b from-[#9fa4c7] to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[30%] bg-gradient-to-t from-[#9d93cd] via-[#9d93cd]/70 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-[73.75rem] px-5 pb-28 sm:px-8 sm:pb-36">
        <Reveal className="-mt-6 text-center text-white sm:-mt-10">
          <h2 className="font-garamond text-[clamp(2.7rem,6vw,5rem)] leading-[1.02] font-semibold drop-shadow-[0_3px_16px_rgba(50,35,120,0.45)]">
            {eventsHeading.line1} <br className="sm:hidden" />
            {eventsHeading.line2}
          </h2>
          <p className="font-garamond mx-auto mt-4 text-[clamp(1.2rem,2vw,1.6rem)] font-medium text-balance drop-shadow-[0_2px_8px_rgba(50,35,120,0.5)]">
            {eventsHeading.subtitle}
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 justify-items-center gap-x-10 gap-y-10 sm:mt-20 sm:grid-cols-2 sm:gap-y-14 md:landscape:grid-cols-3 md:max-lg:landscape:gap-x-6 lg:grid-cols-3">
          {events.map((event, i) => (
            <EventCard key={event.id} event={event} index={i} onClick={() => handleCardClick(event.mapTabId)} />
          ))}
        </div>
      </div>
    </section>
  );
}
