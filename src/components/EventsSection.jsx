import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';
import { MapPin } from 'lucide-react';
import kedarnathBanner from '../assets/kedarnath-banner.webp';
import { KalavaKnot } from './VideoOrnaments';
import { EventMotif } from './EventMotifs';
import { Letters, useProgressOf } from './Motion';
import { ARCH_PATH } from './Shared';
import { scrollToTarget } from '../lib/smooth';
import { WEDDING_DATA } from '../data/weddingData';

// deep jewel tones, one per celebration
const LOOKS = {
  'ring-ceremony': { motif: 'rings', from: '#3a4bb0', to: '#1c2462' },
  'haldi-mehendi': { motif: 'hand', from: '#d98a1f', to: '#8a3f0c' },
  mayra: { motif: 'kalash', from: '#1f8a6a', to: '#0b4238' },
  sangeet: { motif: 'dhol', from: '#8a3aa3', to: '#431657' },
  wedding: { motif: 'mandap', from: '#c02c38', to: '#6a0f1f' },
  reception: { motif: 'lamp', from: '#2b6f9e', to: '#112e55' },
};
const CLIP = { clipPath: 'url(#event-arch)' };

function EventCard({ event, x, index, centers, view, flat, onOpen }) {
  const look = LOOKS[event.id] || LOOKS.reception;
  // signed distance of this card from the middle of the screen, in screen widths
  const d = useTransform(x, (v) => (flat || !view.current ? 0 : Math.max(-1, Math.min(1, ((centers.current[index] ?? 0) + v - view.current / 2) / view.current))));
  const rotateY = useTransform(d, [-1, 0, 1], [42, 0, -42]);
  const scale = useTransform(d, [-1, 0, 1], [0.74, 1, 0.74]);
  const y = useTransform(d, [-1, 0, 1], ['9svh', '0svh', '9svh']);
  const motifX = useTransform(d, [-1, 0, 1], ['-26%', '0%', '26%']);

  return (
    <motion.button
      type="button"
      data-event-card
      style={{ rotateY, scale, y, transformPerspective: 1300 }}
      onClick={onOpen}
      aria-label={`${event.title}, ${event.date}, ${event.time}. View venue on the map`}
      className="group @container relative aspect-[0.64] w-[min(76vw,25rem,48svh)] shrink-0 cursor-pointer outline-none will-change-transform focus-visible:brightness-125"
    >
      <span className="absolute -inset-[9%] bg-[radial-gradient(closest-side,rgba(20,14,62,0.75),rgba(20,14,62,0.45)_65%,transparent)]" />
      <span className="absolute inset-0 bg-[linear-gradient(135deg,#fff0bd,#c9933a_38%,#f9dc92_62%,#a86f22)]" style={CLIP} />
      <span className="absolute inset-[1.1cqw] overflow-hidden" style={{ ...CLIP, background: `radial-gradient(90% 60% at 50% 36%, ${look.from}, ${look.to})` }}>
        <span className="jali absolute inset-0" />
      </span>
      <svg viewBox="0 0 1 1" preserveAspectRatio="none" className="absolute inset-[3.6cqw] h-[calc(100%-7.2cqw)] w-[calc(100%-7.2cqw)]" aria-hidden="true">
        <path d={ARCH_PATH} fill="none" stroke="#f3d286" strokeOpacity="0.75" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
      </svg>

      <span className="absolute inset-0 flex flex-col items-center px-[9%] pt-[24cqw] text-center">
        <motion.span style={{ x: motifX }} className="relative grid w-[54cqw] place-items-center text-[#fbe3a6]">
          <span className="absolute inset-0 rounded-full bg-[radial-gradient(closest-side,rgba(255,226,150,0.35),transparent)] transition-transform duration-700 group-hover:scale-125" />
          <EventMotif name={look.motif} className="relative w-[46cqw]" />
        </motion.span>
        <span className="font-gilda mt-[5cqw] text-[10.4cqw] leading-[1.08] whitespace-nowrap text-[#ffeec2]">{event.title}</span>
        <span className="my-[3.6cqw] h-px w-[46%] bg-gradient-to-r from-transparent via-[#f3d286] to-transparent" />
        <span className="font-garamond space-y-[0.6cqw] text-[6.7cqw] leading-snug text-white">
          <span className="block font-semibold">{event.date}</span>
          <span className="block">{event.time}</span>
          <span className="block">{event.location}</span>
        </span>
        <span className="font-garamond mt-[4.6cqw] inline-flex items-center gap-[1.6cqw] rounded-full border border-[#f3d286] px-[5cqw] py-[1.6cqw] text-[5.8cqw] font-semibold text-[#ffeec2] transition-colors duration-300 group-hover:bg-[#f3d286] group-hover:text-[#3a2210]">
          <MapPin className="h-[5.4cqw] w-[5.4cqw]" /> View on map
        </span>
      </span>
    </motion.button>
  );
}

export default function EventsSection({ onSelectVenue }) {
  const { eventsHeading, events } = WEDDING_DATA;
  const flat = useReducedMotion();
  const ref = useRef(null);
  const track = useRef(null);
  const centers = useRef([]);
  const view = useRef(0);
  const [travel, setTravel] = useState(0);
  const travelMv = useMotionValue(0);

  // the section is exactly as tall as the row of cards is long, so one px of scroll moves the row one px
  useEffect(() => {
    const measure = () => {
      if (!track.current) return;
      view.current = document.documentElement.clientWidth;
      centers.current = [...track.current.querySelectorAll('[data-event-card]')].map((c) => c.offsetLeft + c.offsetWidth / 2);
      const dist = flat ? 0 : Math.max(0, track.current.scrollWidth - view.current);
      travelMv.set(dist);
      setTravel(dist);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track.current);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [flat, travelMv]);

  const p = useProgressOf(ref, ['start start', 'end end']);
  const x = useTransform([p, travelMv], ([v, t]) => -v * t);
  const bgX = useTransform(p, [0, 1], ['0%', '-16%']);
  const shade = useTransform(p, [0, 0.16], [0.12, 0.62]);
  const knot = useTransform(p, [0, 1], ['0%', '100%']);

  const open = (mapTabId) => {
    onSelectVenue?.(mapTabId);
    scrollToTarget(document.getElementById('venue-map'), 2.2);
  };

  // keyboard users: bring the focused card to the middle
  const onFocus = (e) => {
    const card = e.target.closest('[data-event-card]');
    if (flat || !card?.matches(':focus-visible')) return;
    const i = [...track.current.querySelectorAll('[data-event-card]')].indexOf(card);
    scrollToTarget(ref.current.offsetTop + centers.current[i] - view.current / 2, 0.8);
  };

  return (
    <section ref={ref} id="events" className="relative bg-[#8f82c6]" style={{ height: flat ? 'auto' : `calc(100svh + ${travel}px)` }}>
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <clipPath id="event-arch" clipPathUnits="objectBoundingBox">
          <path d={ARCH_PATH} />
        </clipPath>
      </svg>
      <div className={flat ? 'relative overflow-hidden' : 'sticky top-0 h-svh overflow-clip'}>
        <motion.img
          src={kedarnathBanner}
          alt="Kedarnath temple in the snowy Himalayas with Nandi"
          style={{ x: bgX }}
          className="absolute inset-y-0 left-0 h-full w-[122%] max-w-none object-cover object-[80%_50%] sm:object-center"
        />
        <motion.div style={{ opacity: shade }} className="absolute inset-0 bg-[#2a2268]" />
        <div className="absolute inset-x-0 top-0 h-[24%] bg-gradient-to-b from-[#9fa4c7] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-[16%] bg-gradient-to-t from-[#a99fd2] to-transparent" />

        <motion.div
          ref={track}
          onFocus={onFocus}
          style={{ x }}
          className={`relative flex items-center gap-[clamp(1.25rem,4vw,4.5rem)] ${flat ? 'flex-wrap justify-center px-5 py-28' : 'h-full w-max pr-[calc(50vw-min(76vw,25rem,48svh)/2)] will-change-transform'}`}
        >
          <div className={`shrink-0 px-6 text-center text-white ${flat ? 'w-full' : 'w-screen lg:w-[62vw]'}`}>
            <h2 className="font-gilda text-[clamp(2.6rem,min(11vw,15svh),6.4rem)] leading-[1.04] drop-shadow-[0_4px_24px_rgba(35,25,95,0.7)]">
              <Letters text={eventsHeading.line1} />
              <br />
              <Letters text={eventsHeading.line2} delay={0.25} className="text-[#fbe3a6]" />
            </h2>
            <p className="font-garamond mx-auto mt-5 max-w-[30ch] text-[clamp(1.2rem,min(4.6vw,4svh),1.7rem)] leading-snug text-balance drop-shadow-[0_2px_10px_rgba(35,25,95,0.8)]">{eventsHeading.subtitle}</p>
          </div>
          {events.map((event, i) => (
            <EventCard key={event.id} event={event} index={i} x={x} centers={centers} view={view} flat={flat} onOpen={() => open(event.mapTabId)} />
          ))}
        </motion.div>

        {/* sacred thread: the kalava knot slides along as the celebrations pass */}
        {!flat && (
          <div aria-hidden="true" className="absolute inset-x-[12vw] bottom-[4.5svh] h-px bg-white/60 sm:inset-x-[30vw]">
            <motion.div style={{ left: knot }} className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2">
              <KalavaKnot className="h-7 w-3 rotate-90" />
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}
