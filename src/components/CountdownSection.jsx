import React, { useEffect, useState } from 'react';
import countdownKedarnath from '../assets/countdown-kedarnath.webp';
import { AnimatePresence, motion, useTransform } from 'framer-motion';
import { Reveal } from './Shared';
import { Letters, useSectionProgress } from './Motion';
import { WEDDING_DATA } from '../data/weddingData';

function getTimeLeft(targetISO) {
  const s = Math.floor(Math.max(0, new Date(targetISO).getTime() - Date.now()) / 1000);
  const pad = (n) => String(n).padStart(2, '0');
  return [
    ['Days', pad(Math.floor(s / 86400))],
    ['Hours', pad(Math.floor(s / 3600) % 24)],
    ['Minutes', pad(Math.floor(s / 60) % 60)],
    ['Seconds', pad(s % 60)],
  ];
}

/** A digit pair that rolls over like a temple bell counter */
function Roll({ value }) {
  return (
    <span className="relative block h-[1.1em] overflow-hidden">
      <AnimatePresence initial={false}>
        <motion.span key={value} initial={{ y: '100%' }} animate={{ y: '0%' }} exit={{ y: '-100%' }} transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }} className="absolute inset-0">
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function CountdownSection() {
  const { countdown, countdownTargetISO } = WEDDING_DATA;
  const [ref, p] = useSectionProgress(['start end', 'end start']);
  const imgY = useTransform(p, [0, 1], ['-12%', '6%']);
  const imgScale = useTransform(p, [0.2, 1], [1.22, 1.02]);
  const [units, setUnits] = useState(() => getTimeLeft(countdownTargetISO));

  useEffect(() => {
    const id = setInterval(() => setUnits(getTimeLeft(countdownTargetISO)), 1000);
    return () => clearInterval(id);
  }, [countdownTargetISO]);

  return (
    <section ref={ref} id="countdown" className="relative -mt-px w-full overflow-hidden bg-[linear-gradient(to_bottom,#ede3f5_0,#a9a9d0_24rem,#9496c0_39rem)]">
      <div className="relative z-10 mx-auto max-w-[57.5rem] px-4 pt-[12svh] text-center">
        <h2 className="font-gilda text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[1.1]  text-balance text-[#232d80]">
          <Letters text={countdown.heading} stagger={0.025} />
        </h2>
        <Reveal as="p" delay={0.08} className="font-garamond mx-auto mt-5 max-w-[42ch] text-[clamp(1.2rem,1.9vw,1.5rem)] leading-snug text-balance text-[#262955]">
          {countdown.subtitle.join(' ')}
        </Reveal>
        <Reveal delay={0.16} className="mx-auto mt-10 grid max-w-[42.5rem] grid-cols-4 gap-2.5 sm:gap-5">
          {units.map(([label, value]) => (
            <div key={label} className="rounded-t-full rounded-b-xl border-2 border-[#d9ab52] bg-[#fdf9f0] px-1 pt-8 pb-4 shadow-[0_14px_28px_rgba(40,38,100,0.25)] sm:pt-12 sm:pb-6">
              <span className="font-gilda block text-[clamp(1.9rem,5vw,3.4rem)] leading-none tabular-nums text-[#a3302b]"><Roll value={value} /></span>
              <span className="font-garamond mt-2 block text-[clamp(0.85rem,1.6vw,1.15rem)] font-medium text-[#5b4a3a]">{label}</span>
            </div>
          ))}
        </Reveal>
      </div>

      {/* The painting's empty sky sits behind the counter */}
      <div className="relative -mt-[34vw] aspect-[4/5] w-full sm:-mt-[min(20vw,22rem)] sm:max-h-[115svh] sm:aspect-[1344/756]">
        <motion.img
          style={{ y: imgY, scale: imgScale }}
          src={countdownKedarnath}
          alt="Kedarnath temple beneath snowy Himalayan peaks at dusk"
          className="h-full w-full object-cover object-bottom [mask-image:linear-gradient(to_bottom,transparent,black_38%)]"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[16%] bg-gradient-to-t from-[#e6dcf2] to-transparent" />
      </div>
    </section>
  );
}
