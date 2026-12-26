import React from 'react';
import { motion, useMotionTemplate, useReducedMotion, useTransform } from 'framer-motion';
import shivlingWaterfall from '../assets/shivling-waterfall.webp';
import { StarDivider } from './VideoOrnaments';
import { Mandala, ScrollWords, useSectionProgress, useTall } from './Motion';
import { WEDDING_DATA } from '../data/weddingData';

/** A small temple doorway opens until the whole screen is inside it, then the prayer lights up word by word */
export default function ShivlingWaterfallSection() {
  const { shivShloka } = WEDDING_DATA;
  const [ref, p] = useSectionProgress();
  const reduced = useReducedMotion();
  const tall = useTall();

  const v = useTransform(p, [0, 0.36], reduced ? [0, 0] : [16, 0]);
  const h = useTransform(p, [0, 0.36], reduced ? [0, 0] : [tall ? 19 : 32, 0]);
  const round = useTransform(p, [0, 0.36], reduced ? [0, 0] : [50, 0]);
  const clipPath = useMotionTemplate`inset(${v}% ${h}% ${v}% ${h}% round ${round}vw ${round}vw 0 0)`;
  const imgY = useTransform(p, [0, 1], ['0%', '-34%']);
  const imgScale = useTransform(p, [0, 0.4], [tall ? 1.15 : 1.4, 1]);
  // keep the Shivling in the doorway while it is small, then settle into the full painting
  const imgX = useTransform(p, [0, 0.4], [tall ? '0%' : '16%', '0%']);
  const dark = useTransform(p, [0.34, 0.48], [0, 0.66]);
  const textY = useTransform(p, [0.36, 0.95], ['8svh', '-4svh']);
  const textOpacity = useTransform(p, [0.36, 0.44], [0, 1]);
  const mandala = useTransform(p, [0, 0.3], [0.8, 0]);
  const mist = useTransform(p, [0.9, 1], [0, 1]);

  return (
    <section ref={ref} aria-label="Prayer to Lord Shiva" className="relative h-[340svh] bg-gradient-to-b from-[#a99fd2] to-[#f6eaf0]">
      <div className="sticky top-0 h-svh overflow-hidden">
        <motion.div style={{ opacity: mandala }} className="absolute inset-0 grid place-items-center text-[#fbe9bd]">
          <Mandala progress={p} turn={260} className="w-[min(125vw,115svh)]" />
        </motion.div>
        <motion.div style={{ clipPath }} className="absolute inset-0 will-change-[clip-path]">
          <motion.img
            src={shivlingWaterfall}
            alt="Shivling wrapped by a golden serpent above a waterfall, with Trishul and Damru"
            style={{ x: imgX, y: imgY, scale: imgScale }}
            className="absolute inset-x-0 top-0 h-[152%] w-full object-cover object-[20%_0%] will-change-transform"
          />
          <motion.div style={{ opacity: dark }} className="absolute inset-0 bg-[#1d1a4d]" />
        </motion.div>

        <motion.div style={{ y: textY, opacity: textOpacity }} className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center">
          <p className="font-devanagari text-[clamp(1.35rem,min(6vw,7svh),3.5rem)] leading-[1.6] font-semibold text-[#ffe9b0]">
            <ScrollWords lines={shivShloka.lines} progress={p} from={0.42} to={0.72} />
          </p>
          <StarDivider className="my-[2.5svh] h-5 w-full max-w-[26rem]" />
          <p className="font-garamond max-w-[40ch] text-[clamp(1.05rem,min(4.4vw,3.8svh),1.6rem)] leading-snug text-balance text-white">
            <ScrollWords lines={shivShloka.meaning} progress={p} from={0.66} to={0.88} />
          </p>
        </motion.div>
        <motion.div style={{ opacity: mist }} className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#f6eaf0] to-transparent" />
      </div>
    </section>
  );
}
