import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import handShiv from '../assets/hand-shiv.webp';
import handParvati from '../assets/hand-parvati.webp';
import galleryFireworks from '../assets/gallery-fireworks.webp';
import galleryHaldi from '../assets/gallery-haldi.webp';
import galleryVarmala from '../assets/gallery-varmala.webp';
import galleryMehendi from '../assets/gallery-mehendi.webp';
import galleryFloral from '../assets/gallery-floral.webp';
import { LotusFloralCluster } from './OrnateSvgs';
import { COUPLE_FRAME_SIDE_PCT, CoupleFrameBottom, CoupleFrameTop, StarDivider, TrishulDamruCrest } from './VideoOrnaments';
import { ArchPhoto, Reveal } from './Shared';
import { WEDDING_DATA } from '../data/weddingData';

// The first photo is square, the rest are 3:2. The grid below is sized so none of them is cropped on wide screens.
const PHOTOS = [
  { src: galleryHaldi, alt: 'Laughing together under marigold petals at the haldi' },
  { src: galleryVarmala, alt: 'Bowing to each other at the varmala' },
  { src: galleryFireworks, alt: 'Walking in as sparklers light up the hall' },
  { src: galleryFloral, alt: 'Cheek to cheek, covered in flower petals' },
  { src: galleryMehendi, alt: 'A quiet moment, showing the bridal mehendi' },
];

function CoupleNote({ note }) {
  return (
    <div className="relative w-full pt-10">
      <div className="relative">
        <TrishulDamruCrest withScrolls className="pointer-events-none absolute -top-[14%] left-1/2 z-20 w-[34%] -translate-x-1/2" />
        <CoupleFrameTop className="block w-full" />
      </div>
      <div className="relative -my-px bg-[#FDF9F1]" style={{ marginInline: `${COUPLE_FRAME_SIDE_PCT}%` }}>
        <span className="absolute inset-y-0 -left-[2px] w-[4px] bg-[#E7C47A]" />
        <span className="absolute inset-y-0 -right-[2px] w-[4px] bg-[#E7C47A]" />
        <p className="font-garamond px-6 text-center text-pretty text-[clamp(1.15rem,1.6vw,1.4rem)] leading-[1.5] font-medium text-[#35385f] sm:px-10">{note}</p>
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

function Hands() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center 0.6'] });
  const leftX = useTransform(scrollYProgress, [0, 1], ['-24%', '0%']);
  const rightX = useTransform(scrollYProgress, [0, 1], ['24%', '0%']);
  const glow = useTransform(scrollYProgress, [0.75, 1], [0, 1]);
  return (
    <div ref={ref} className="relative mt-16 aspect-[1344/415] w-full overflow-hidden sm:mt-20">
      <motion.div
        style={{ opacity: glow }}
        className="absolute top-[37%] left-[50.5%] aspect-square w-[24%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,214,120,0.75),rgba(255,226,160,0.3)_45%,transparent)]"
      />
      <motion.img src={handShiv} alt="Lord Shiva's hand reaching out" loading="lazy" style={{ x: leftX }} className="absolute inset-0 h-full w-full" />
      <motion.img src={handParvati} alt="Goddess Parvati's hand reaching out" loading="lazy" style={{ x: rightX }} className="absolute inset-0 h-full w-full" />
    </div>
  );
}

function Lightbox({ index, setIndex }) {
  const ref = useRef(null);
  const open = index !== null;
  useEffect(() => {
    const d = ref.current;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  const step = (n) => setIndex((i) => (i === null ? i : (i + n + PHOTOS.length) % PHOTOS.length));
  const btn = 'absolute grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-[#fdf9f0] text-[#27307f] shadow-lg transition hover:bg-white';
  return (
    <dialog
      ref={ref}
      onClose={() => setIndex(null)}
      onClick={(e) => e.target === e.currentTarget && setIndex(null)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') step(1);
        if (e.key === 'ArrowLeft') step(-1);
      }}
      aria-label="Photo viewer"
      className="m-auto max-h-none max-w-none overflow-visible bg-transparent p-0 backdrop:bg-[#171a42]/90"
    >
      {open && (
        <>
          <img src={PHOTOS[index].src} alt={PHOTOS[index].alt} className="block max-h-[calc(100svh-9.5rem)] max-w-[92vw] rounded-md border-4 border-[#fdf9f0]" />
          <button type="button" aria-label="Previous photo" onClick={() => step(-1)} className={`${btn} -bottom-14 left-[calc(50%-80px)]`}><ChevronLeft /></button>
          <button type="button" aria-label="Close" onClick={() => setIndex(null)} className={`${btn} -bottom-14 left-[calc(50%-22px)]`}><X /></button>
          <button type="button" aria-label="Next photo" onClick={() => step(1)} className={`${btn} -bottom-14 left-[calc(50%+36px)]`}><ChevronRight /></button>
        </>
      )}
    </dialog>
  );
}

function GalleryTile({ photo, onClick, className }) {
  return (
    <Reveal className={className}>
      <button
        type="button"
        onClick={onClick}
        aria-label={`Open photo: ${photo.alt}`}
        className="group block h-full w-full cursor-pointer overflow-hidden rounded-[6px] bg-[#d9cbef] shadow-[0_12px_28px_rgba(62,50,112,0.2)] ring-1 ring-[#d9b768] ring-offset-4 ring-offset-[#fdf9f0] outline-none focus-visible:ring-4 focus-visible:ring-[#2b3a9c]"
      >
        <img src={photo.src} alt={photo.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
      </button>
    </Reveal>
  );
}

export default function CoupleAndGallerySection() {
  const { coupleStory, galleryHeading } = WEDDING_DATA;
  const [open, setOpen] = useState(null);
  const tile = (i, className) => <GalleryTile photo={PHOTOS[i]} onClick={() => setOpen(i)} className={className} />;

  return (
    <section id="couple" className="relative -mt-px w-full overflow-hidden bg-gradient-to-b from-[#f6eaf0] via-[#f4ecf3] to-[#ede3f5]">
      <div className="mx-auto max-w-[73.75rem] px-5 sm:px-8">
        <Reveal as="h2" className="font-garamond text-center text-[clamp(1.6rem,9.6vw,2.4rem)] sm:text-[clamp(2.4rem,4.8vw,4rem)] leading-[1.08] font-semibold text-[#2b3a9c]">
          {coupleStory.eyebrow} <br className="sm:hidden" />
          {coupleStory.heading}
        </Reveal>

        <div className="mt-12 grid items-center gap-10 sm:mt-16 md:grid-cols-[minmax(0,0.78fr)_minmax(0,1fr)] md:gap-8 lg:gap-14">
          <Reveal className="mx-auto w-full max-w-[min(28.75rem,72svh)]">
            <ArchPhoto src={galleryFireworks} alt="The bride and groom standing together as sparklers light up the hall" imgClassName="object-[52%_50%]" />
          </Reveal>
          <Reveal delay={0.12} className="mx-auto w-full max-w-[40rem]">
            <CoupleNote note={coupleStory.note} />
          </Reveal>
        </div>
      </div>

      <Hands />

      <div id="gallery" className="mx-auto max-w-[70rem] px-5 pt-16 pb-24 sm:px-8 sm:pt-20 sm:pb-32">
        <Reveal className="text-center">
          <h2 className="font-garamond text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[1.12] font-medium text-balance text-[#2b3a9c]">
            {galleryHeading.line1} {galleryHeading.line2}
          </h2>
          <StarDivider className="mx-auto mt-5 h-5 w-full max-w-[26.25rem]" />
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-5 sm:gap-6 md:grid-cols-[4fr_3fr]">
          {tile(0, 'col-span-2 aspect-square md:col-span-1')}
          <div className="col-span-2 grid grid-cols-2 gap-5 sm:gap-6 md:col-span-1 md:grid-cols-1 md:grid-rows-2">
            {tile(1, 'aspect-square min-h-0 md:aspect-auto')}
            {tile(2, 'aspect-square min-h-0 md:aspect-auto')}
          </div>
          <div className="col-span-2 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
            {tile(3, 'aspect-[3/2]')}
            {tile(4, 'aspect-[3/2]')}
          </div>
        </div>
      </div>
      <Lightbox index={open} setIndex={setOpen} />
    </section>
  );
}
