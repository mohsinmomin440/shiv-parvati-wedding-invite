import React from 'react';
import { motion, useReducedMotion, useTransform } from 'framer-motion';
import closingShivParvati from '../assets/closing-shiv-parvati.webp';
import { StarDivider } from './VideoOrnaments';
import { Letters, useSectionProgress } from './Motion';
import { WEDDING_DATA } from '../data/weddingData';

/** The camera pulls back from the couple to the whole valley, then night falls and the names appear */
export default function ClosingFooter() {
  const { groom, bride, heroDate, closing } = WEDDING_DATA;
  const [ref, p] = useSectionProgress();
  const reduced = useReducedMotion();
  const scale = useTransform(p, [0, 0.75], [reduced ? 1 : 1.7, 1]);
  const night = useTransform(p, [0.5, 0.85], [0, 1]);
  const textY = useTransform(p, [0.55, 0.9], ['14svh', '0svh']);

  return (
    <footer ref={ref} className="relative h-[260svh] bg-[#262c66]">
      <div className="sticky top-0 h-svh overflow-hidden text-center">
        <motion.img
          src={closingShivParvati}
          alt="Lord Shiva and Goddess Parvati seated together, looking towards Kedarnath temple"
          style={{ scale }}
          className="absolute inset-0 h-full w-full origin-[42%_45%] object-cover object-[32%_50%] will-change-transform"
        />
        <motion.div style={{ opacity: night }} className="absolute inset-0 bg-gradient-to-t from-[#1b2055] via-[#1b2055]/75 to-[#1b2055]/10" />
        <motion.div style={{ opacity: night, y: textY }} className="absolute inset-x-0 bottom-[7svh] px-5 text-[#fdf3dc]">
          <p className="font-garamond mx-auto max-w-[34ch] text-[clamp(1.15rem,min(4.6vw,4svh),1.6rem)] leading-snug text-balance">{closing.message}</p>
          <p className="font-gilda mt-[2svh] text-[clamp(2.5rem,min(12vw,14svh),6.4rem)] leading-[1.05]">
            <Letters text={groom.firstName} /> <span className="font-script text-[#f2cf84]">&amp;</span> <Letters text={bride.firstName} delay={0.2} />
          </p>
          <StarDivider className="mx-auto mt-[2svh] h-5 w-full max-w-[22.5rem]" />
          <p className="font-garamond mt-2 text-lg">{heroDate.day} {heroDate.monthYear}</p>
        </motion.div>
      </div>
    </footer>
  );
}
