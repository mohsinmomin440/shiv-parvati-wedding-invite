import React from 'react';
import { motion, useReducedMotion, useTransform } from 'framer-motion';
import handShiv from '../assets/hand-shiv.webp';
import handParvati from '../assets/hand-parvati.webp';
import { Mandala, ScrollWords, useSectionProgress } from './Motion';
import { WEDDING_DATA } from '../data/weddingData';

const PETALS = Array.from({ length: 26 }, (_, i) => {
  const a = (i / 26) * Math.PI * 2 + (i % 3) * 0.2;
  const r = 24 + ((i * 37) % 30);
  return { x: `${Math.cos(a) * r}vmax`, y: `${Math.sin(a) * r * 0.75}vmax`, rot: (i % 2 ? 1 : -1) * (160 + i * 14), size: 0.7 + (i % 4) * 0.28, color: ['#e2476b', '#f0a63c', '#f6b8c8', '#fbe3a6'][i % 4] };
});

function Petal({ petal, progress }) {
  const x = useTransform(progress, [0, 1], ['0vmax', petal.x]);
  const y = useTransform(progress, [0, 1], ['0vmax', petal.y]);
  const rotate = useTransform(progress, [0, 1], [0, petal.rot]);
  const opacity = useTransform(progress, [0, 0.04, 0.75, 1], [0, 1, 1, 0]);
  return <motion.span style={{ x, y, rotate, opacity, width: `${petal.size * 1.5}rem`, height: `${petal.size}rem`, backgroundColor: petal.color }} className="absolute rounded-tl-full rounded-br-full" />;
}

/** The two hands travel across the screen and touch; petals burst from that point */
export default function HandsSection() {
  const { handsLine } = WEDDING_DATA;
  const [ref, p] = useSectionProgress(['start end', 'end end']);
  const reduced = useReducedMotion();
  const left = useTransform(p, [0.12, 0.6], [reduced ? '0%' : '-52%', '0%']);
  const right = useTransform(p, [0.12, 0.6], [reduced ? '0%' : '52%', '0%']);
  const tilt = useTransform(p, [0.12, 0.6], [reduced ? 0 : 7, 0]);
  const tiltR = useTransform(tilt, (t) => -t);
  const glow = useTransform(p, [0.56, 0.68, 1], [0, 1, 0.75]);
  const glowScale = useTransform(p, [0.56, 0.74], [0.2, 1]);
  const burst = useTransform(p, [0.6, 1], [0, 1]);

  return (
    <section ref={ref} aria-label="Shiv and Parvati's hands meeting" className="relative -mt-px h-[260svh] bg-gradient-to-b from-[#f6eaf0] to-[#efe4f4]">
      <div className="sticky top-0 h-svh overflow-hidden">
        <motion.div style={{ opacity: glow, scale: glowScale }} className="absolute inset-0 grid place-items-center text-[#d9ab52]/70">
          <Mandala progress={p} turn={180} className="w-[min(120vw,105svh)]" />
        </motion.div>
        <motion.div style={{ opacity: glow, scale: glowScale }} className="absolute top-1/2 left-1/2 -mt-[30vmin] -ml-[30vmin] size-[60vmin] rounded-full bg-[radial-gradient(closest-side,rgba(255,206,96,0.85),rgba(255,226,160,0.35)_45%,transparent)]" />
        {/* the fingertips touch at 50.4% / 37% of this box, which is placed on the screen centre */}
        <div className="absolute top-1/2 left-1/2 aspect-[1344/415] w-[max(100vw,46rem)] -translate-x-[50.4%] -translate-y-[37%]">
          <motion.img src={handShiv} alt="Lord Shiva's hand reaching out" style={{ x: left, rotate: tilt }} className="absolute inset-0 h-full w-full origin-left will-change-transform" />
          <motion.img src={handParvati} alt="Goddess Parvati's hand reaching out" style={{ x: right, rotate: tiltR }} className="absolute inset-0 h-full w-full origin-right will-change-transform" />
        </div>
        <div aria-hidden="true" className="absolute top-1/2 left-1/2">
          {!reduced && PETALS.map((petal, i) => <Petal key={i} petal={petal} progress={burst} />)}
        </div>
        <p className="font-gilda absolute inset-x-0 bottom-[11svh] px-6 text-center text-[clamp(1.6rem,min(7vw,8svh),3.8rem)] leading-tight text-balance text-[#2b3a9c]">
          <ScrollWords lines={handsLine} progress={p} from={0.62} to={0.84} />
        </p>
      </div>
    </section>
  );
}
