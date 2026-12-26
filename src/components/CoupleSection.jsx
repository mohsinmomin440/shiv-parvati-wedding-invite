import React, { useRef } from 'react';
import { motion, useReducedMotion, useTransform } from 'framer-motion';
import galleryFireworks from '../assets/gallery-fireworks.webp';
import { LotusFloralCluster } from './OrnateSvgs';
import { COUPLE_FRAME_SIDE_PCT, CoupleFrameBottom, CoupleFrameTop, TrishulDamruCrest } from './VideoOrnaments';
import { ArchPhoto } from './Shared';
import { Letters, Mandala, Parallax, ScrollWords, useProgressOf, useSectionProgress } from './Motion';
import { WEDDING_DATA } from '../data/weddingData';

function NameRibbon() {
  const { groom, bride } = WEDDING_DATA;
  const [ref, p] = useSectionProgress(['start end', 'end start']);
  const x = useTransform(p, [0, 1], ['0%', '-42%']);
  return (
    <div ref={ref} aria-hidden="true" className="overflow-hidden py-[4svh]">
      <motion.p style={{ x }} className="font-gilda w-max text-[clamp(4.5rem,15vw,13rem)] leading-[1.1] whitespace-nowrap text-[#d9c9ea] will-change-transform">
        {Array.from({ length: 4 }, (_, i) => (
          <React.Fragment key={i}>
            {groom.firstName} <span className="font-script text-[#d9ab52]">&amp;</span> {bride.firstName} <span className="mx-[0.15em] text-[#d9ab52]">✦</span>{' '}
          </React.Fragment>
        ))}
      </motion.p>
    </div>
  );
}

function CoupleNote({ note }) {
  const ref = useRef(null);
  const progress = useProgressOf(ref, ['start 0.85', 'end 0.55']);
  return (
    <div className="relative w-full pt-10">
      <div className="relative">
        <TrishulDamruCrest withScrolls className="pointer-events-none absolute -top-[14%] left-1/2 z-20 w-[34%] -translate-x-1/2" />
        <CoupleFrameTop className="block w-full" />
      </div>
      <div className="relative -my-px bg-[#FDF9F1]" style={{ marginInline: `${COUPLE_FRAME_SIDE_PCT}%` }}>
        <span className="absolute inset-y-0 -left-[2px] w-[4px] bg-[#E7C47A]" />
        <span className="absolute inset-y-0 -right-[2px] w-[4px] bg-[#E7C47A]" />
        <p ref={ref} className="font-garamond px-6 text-center text-[clamp(1.15rem,1.6vw,1.4rem)] leading-[1.5] font-medium text-pretty text-[#2c2f5c] sm:px-10">
          <ScrollWords lines={note} progress={progress} />
        </p>
      </div>
      <div className="relative">
        <CoupleFrameBottom className="block w-full" />
        <LotusFloralCluster className="pointer-events-none absolute top-[8%] left-[10%] z-20 w-[24%] rotate-[18deg]" />
        <div className="pointer-events-none absolute top-[8%] right-[10%] z-20 w-[24%] -scale-x-100">
          <LotusFloralCluster className="w-full rotate-[18deg]" />
        </div>
      </div>
    </div>
  );
}

export default function CoupleSection() {
  const { coupleStory } = WEDDING_DATA;
  const reduced = useReducedMotion();
  const [ref, p] = useSectionProgress(['start end', 'end start']);
  const photo = useRef(null);
  const q = useProgressOf(photo, ['start end', 'center center']);
  const rotateY = useTransform(q, [0, 1], [reduced ? 0 : 55, 0]);
  const scale = useTransform(q, [0, 1], [reduced ? 1 : 0.78, 1]);

  return (
    <section ref={ref} id="couple" className="relative -mt-px overflow-clip bg-[#f6eaf0] pt-10 pb-16 sm:pb-24">
      <NameRibbon />
      <div className="mx-auto max-w-[73.75rem] px-5 pt-6 sm:px-8">
        <h2 className="font-gilda text-center text-[clamp(1.9rem,min(8.4vw,6rem),4.6rem)] leading-[1.12] text-[#2b3a9c]">
          <Letters text={coupleStory.eyebrow} stagger={0.03} /> <br className="hidden portrait:max-sm:block" />
          <Letters text={coupleStory.heading} delay={0.2} stagger={0.03} />
        </h2>
        <div className="mt-12 grid items-center gap-12 sm:mt-16 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] md:gap-8 lg:gap-16">
          <div ref={photo} className="relative mx-auto w-full max-w-[min(28.75rem,72svh)]">
            <Mandala progress={p} turn={200} className="absolute top-1/2 left-1/2 -mt-[75%] -ml-[75%] w-[150%] max-w-none text-[#d9ab52]/50" />
            <motion.div style={{ rotateY, scale, transformPerspective: 1100 }} className="relative will-change-transform">
              <ArchPhoto src={galleryFireworks} alt="The bride and groom standing together as sparklers light up the hall" imgClassName="object-[52%_50%]" />
            </motion.div>
          </div>
          <Parallax speed={0.12} className="mx-auto w-full max-w-[40rem]">
            <CoupleNote note={coupleStory.note} />
          </Parallax>
        </div>
      </div>
    </section>
  );
}
