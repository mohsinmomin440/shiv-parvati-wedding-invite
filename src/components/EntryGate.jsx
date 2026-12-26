import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import heroKailash from '../assets/hero-kailash.webp';
import { HangingBell } from './OrnateSvgs';
import { Damru, GateArchFrame, Sparkle } from './VideoOrnaments';
import { WEDDING_DATA } from '../data/weddingData';

const LEAVES = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  x: (i * 61) % 100,
  y: 18 + ((i * 37) % 60),
  dx: (i % 2 ? 1 : -1) * (120 + (i % 5) * 60),
  dy: -(80 + (i % 4) * 70),
  rot: (i % 2 ? 1 : -1) * (180 + i * 20),
  color: i % 3 === 0 ? '#9ab86a' : i % 3 === 1 ? '#f2a7bd' : '#e98aa6',
}));

/**
 * Opening screen: Himalayan sunrise, white onion-arch card with bells and
 * the "Tap to Enter" button. On tap the card dissolves into clouds and
 * the invitation below is revealed.
 */
export default function EntryGate({ onEnter }) {
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);
  const { groom, bride, heroDate } = WEDDING_DATA;

  const handleEnter = () => {
    if (leaving) return;
    setLeaving(true);
    onEnter?.();
    window.setTimeout(() => setGone(true), 2300);
  };

  if (gone) return null;

  return (
    <div
      className="fixed inset-0 z-[60] overflow-hidden bg-[#c9bde0]"
      style={{ pointerEvents: leaving ? 'none' : 'auto' }}
      aria-hidden={leaving}
    >
      {/* Background scene */}
      <motion.img
        src={heroKailash}
        alt="Mount Kailash at sunrise with Shivling, diya and cherry blossoms"
        className="absolute inset-0 h-full w-full object-cover object-[15%_50%] lg:object-center"
        initial={{ scale: 1.08 }}
        animate={leaving ? { scale: 1.18, opacity: 0 } : { scale: 1 }}
        transition={leaving ? { duration: 2, delay: 0.5, ease: 'easeInOut' } : { duration: 6, ease: 'easeOut' }}
      />
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-white/5 via-transparent to-[#cbbde4]/30"
        animate={leaving ? { opacity: 0 } : { opacity: 1 }}
        transition={{ duration: 1.6, delay: 0.5 }}
      />

      {/* Temple bells hanging from the blossom branch (top-left) */}
      <motion.div
        className="pointer-events-none absolute top-[4%] left-[4%] flex [@media(max-height:480px)]:hidden items-start gap-5 sm:left-[6%] sm:gap-8"
        animate={leaving ? { opacity: 0, y: -30 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
      >
        <HangingBell side="left" chainHeight={60} className="h-32 w-12 sm:h-44 sm:w-[4.5rem] drop-shadow-lg" />
        <HangingBell side="right" chainHeight={36} className="h-24 w-10 sm:h-32 sm:w-14 drop-shadow-lg" />
      </motion.div>

      {/* Sparkle bottom-right */}
      <Sparkle className="animate-sparkle pointer-events-none absolute right-[6%] bottom-[14%] h-8 w-8 opacity-70" color="#ffffff" />

      {/* Central arch card */}
      <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={
            leaving
              ? { opacity: 0, scale: 1.12, y: -20, filter: 'blur(14px)' }
              : { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }
          }
          transition={leaving ? { duration: 1.2, ease: 'easeIn' } : { duration: 1.1, ease: 'easeOut' }}
          className="@container relative w-[min(80vw,22.5rem,calc((100svh-7rem)/1.37))] sm:w-[min(62vw,27rem,calc((100svh-7rem)/1.37))] lg:w-[min(34vw,26.25rem,50svh)]"
          style={{ aspectRatio: '380 / 520' }}
        >
          <GateArchFrame className="absolute inset-0 h-full w-full drop-shadow-[0_18px_40px_rgba(90,60,110,0.18)]" />

          {/* bells inside the arch */}
          <HangingBell side="left" chainHeight={52} className="pointer-events-none absolute top-[24%] left-[13%] h-[22%] w-[9%]" />
          <HangingBell side="right" chainHeight={52} className="pointer-events-none absolute top-[24%] right-[13%] h-[22%] w-[9%]" />

          <div className="absolute inset-0 flex flex-col items-center pt-[19%] text-center">
            <Damru className="h-[9%] w-[16%]" />
            <h1 className="font-playfair mt-[8%] text-[14cqw] leading-none font-medium italic text-[#8f2440]">
              {groom.firstName}
            </h1>
            <span className="font-playfair my-[3%] text-[6.4cqw] italic text-[#6f6a72]">Weds</span>
            <h2 className="font-playfair text-[14cqw] leading-none font-medium italic text-[#8f2440]">
              {bride.firstName}
            </h2>
            <span className="mt-[5%] h-px w-[46%] bg-gradient-to-r from-transparent via-[#c9b8b0] to-transparent" />
            <p className="font-playfair mt-[5%] text-[5.6cqw] text-[#6b6670]">Date :</p>
            <p className="font-playfair mt-[1%] text-[7.6cqw] leading-none text-[#5a5560]">{heroDate.day}</p>
            <p className="font-playfair mt-[2%] text-[5.8cqw] text-[#5a5560]">{heroDate.monthYear}</p>
          </div>
        </motion.div>

        <motion.button
          type="button"
          onClick={handleEnter}
          initial={{ opacity: 0, y: 14 }}
          animate={leaving ? { opacity: 0, scale: 0.9 } : { opacity: 1, y: 0 }}
          transition={leaving ? { duration: 0.4 } : { duration: 0.8, delay: 0.6 }}
          className="animate-tap font-playfair relative mt-[clamp(8px,3svh,1.5rem)] flex shrink-0 cursor-pointer items-center gap-2 rounded-full border-2 border-[#e9c46f] bg-gradient-to-b from-[#c4232f] to-[#9b1621] px-7 py-2 text-lg font-medium text-white outline-none hover:brightness-110 focus-visible:ring-4 focus-visible:ring-[#f2d38a]/60 sm:text-xl"
        >
          <Sparkle className="h-3 w-3" />
          Tap to Enter
          <Sparkle className="h-3 w-3" />
        </motion.button>
      </div>

      {/* Cloud burst + leaves when entering */}
      <AnimatePresence>
        {leaving && (
          <>
            {[0, 1, 2, 3, 4].map((i) => (
              <motion.div
                key={`cloud-${i}`}
                className="pointer-events-none absolute rounded-full"
                style={{
                  left: `${10 + i * 18}%`,
                  top: `${30 + (i % 2) * 18}%`,
                  width: '55vw',
                  height: '45vh',
                  marginLeft: '-27vw',
                  background: 'radial-gradient(closest-side, rgba(255,255,255,0.95), rgba(236,228,246,0.7) 55%, rgba(236,228,246,0))',
                }}
                initial={{ opacity: 0, scale: 0.4 }}
                animate={{ opacity: [0, 1, 1, 0], scale: [0.4, 1.3, 1.7, 2.1] }}
                transition={{ duration: 2.2, delay: 0.15 + i * 0.08, ease: 'easeOut' }}
              />
            ))}
            {LEAVES.map((l) => (
              <motion.span
                key={`leaf-${l.id}`}
                className="pointer-events-none absolute h-3 w-5 rounded-tl-full rounded-br-full"
                style={{ left: `${l.x}%`, top: `${l.y}%`, backgroundColor: l.color }}
                initial={{ opacity: 0, x: 0, y: 0, rotate: 0 }}
                animate={{ opacity: [0, 1, 0], x: l.dx, y: l.dy, rotate: l.rot }}
                transition={{ duration: 2, delay: 0.1 + (l.id % 6) * 0.06, ease: 'easeOut' }}
              />
            ))}
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
