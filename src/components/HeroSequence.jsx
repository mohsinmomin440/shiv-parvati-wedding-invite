import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import heroTwilight from '../assets/hero-twilight.webp';
import shivParvatiKailash from '../assets/shiv-parvati-kailash.webp';
import { TwinklingStars } from './AmbientEffects';
import { WEDDING_DATA } from '../data/weddingData';

const NAME =
  'font-gilda text-[clamp(2.4rem,min(14vw,12.5svh),6.6rem)] leading-[0.95] text-white drop-shadow-[0_4px_22px_rgba(20,26,90,0.6)]';

export default function HeroSequence({ entered = false }) {
  const ref = useRef(null);
  const { groom, bride } = WEDDING_DATA;
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const namesDrift = useTransform(scrollYProgress, [0, 1], ['0vh', '-10vh']);

  return (
    <>
      <section ref={ref} id="home" className="relative h-svh min-h-[18.75rem] w-full overflow-hidden bg-[#2f3a78]">
        {/* The camera glides from the open sky down to Kailash, leaving the names clear of the peak */}
        <motion.img
          src={heroTwilight}
          alt="Starry twilight over Mount Kailash with a golden Trishul"
          initial={{ y: '0%', scale: 1.22 }}
          animate={entered ? { y: '-15%', scale: 1 } : { y: '0%', scale: 1.22 }}
          transition={{ duration: 3.8, delay: 1.2, ease: [0.45, 0, 0.2, 1] }}
          className="absolute inset-x-0 top-0 h-[134%] w-full origin-top object-cover object-[44%_50%] will-change-transform sm:object-center"
        />
        <TwinklingStars count={40} />
        <span className="animate-shooting-star pointer-events-none absolute top-[30%] left-[48%] h-[2px] w-28 rounded-full bg-gradient-to-l from-white to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-[#1f2a6a]/45 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[24%] bg-gradient-to-t from-[#a6a5c5] to-transparent" />

        <motion.div style={{ y: namesDrift }} className="absolute inset-x-0 top-[9%]">
          <motion.h1
            initial={{ opacity: 0, y: '14vh', scale: 0.92 }}
            animate={entered ? { opacity: 1, y: '0vh', scale: 1 } : {}}
            transition={{ duration: 2, delay: 3.2, ease: 'easeOut' }}
            className="flex flex-col items-center text-center"
          >
            <span className={NAME}>{groom.firstName}</span>
            <span className="font-script my-1 text-[clamp(1.5rem,min(8vw,6svh),3.4rem)] leading-none text-[#fbe3a6] drop-shadow-[0_3px_12px_rgba(20,26,90,0.7)]">
              weds
            </span>
            <span className={NAME}>{bride.firstName}</span>
          </motion.h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={entered ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 5 }}
          className="pointer-events-none absolute inset-x-0 bottom-6 z-20 flex flex-col items-center gap-2 text-[#2b3270] [@media(max-height:480px)]:hidden"
        >
          <span className="font-ui text-xs font-medium">Scroll</span>
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity }}
            className="block h-6 w-[2px] rounded-full bg-[#2b3270]/70"
          />
        </motion.div>
      </section>

      {/* Shiv & Parvati: the sky colour above matches the hero's mist, so there is no visible join */}
      <section aria-label="Lord Shiva and Goddess Parvati on Mount Kailash" className="relative -mt-px w-full overflow-hidden bg-[#a6a5c5]">
        <div className="relative h-[92svh] w-full sm:h-auto sm:max-h-[125svh] sm:aspect-[1344/756]">
          <motion.img
            src={shivParvatiKailash}
            alt="Lord Shiva and Goddess Parvati seated on Mount Kailash with Nandi and a glowing diya"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 1.4 }}
            className="h-full w-full object-cover object-[50%_40%]"
          />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[14%] bg-gradient-to-b from-[#a6a5c5] to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[24%] bg-gradient-to-t from-[#b2a5da] via-[#b2a5da]/60 to-transparent" />
        </div>
      </section>
    </>
  );
}
