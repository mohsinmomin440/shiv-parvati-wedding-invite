import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useTransform } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import galleryFireworks from '../assets/gallery-fireworks.webp';
import galleryHaldi from '../assets/gallery-haldi.webp';
import galleryVarmala from '../assets/gallery-varmala.webp';
import galleryMehendi from '../assets/gallery-mehendi.webp';
import galleryFloral from '../assets/gallery-floral.webp';
import { Letters, useSectionProgress, useTall } from './Motion';
import { pauseScroll, resumeScroll } from '../lib/smooth';
import { WEDDING_DATA } from '../data/weddingData';

// Resting place of each print, as an offset of its centre from the middle of the stage.
// wide: vw / svh on landscape screens. tall: vw / svh on portrait screens.
const PHOTOS = [
  { src: galleryHaldi, ratio: 1, alt: 'Laughing together under marigold petals at the haldi', wide: [-31, -8, -7], tall: [-17, -22, -6] },
  { src: galleryVarmala, ratio: 1.5, alt: 'Bowing to each other at the varmala', wide: [29, -13, 6], tall: [12, -9, 5] },
  { src: galleryFloral, ratio: 1.5, alt: 'Cheek to cheek, covered in flower petals', wide: [-27, 27, 5], tall: [-11, 7, -4] },
  { src: galleryMehendi, ratio: 1.5, alt: 'A quiet moment, showing the bridal mehendi', wide: [28, 26, -5], tall: [13, 21, 6] },
  { src: galleryFireworks, ratio: 1.5, alt: 'Standing together as sparklers light up the hall', wide: [1, 4, -2], tall: [-2, 33, -3] },
];

/** Each print is thrown in from below / the sides and lands on the table */
function Print({ photo, index, progress, tall, reduced, onOpen }) {
  const [cx, cy, rot] = tall ? photo.tall : photo.wide;
  const a = 0.22 + index * 0.13;
  const range = [a, a + 0.18];
  const side = index % 2 ? 1 : -1;
  const x = useTransform(progress, range, [`${cx + side * 45}vw`, `${cx}vw`]);
  const y = useTransform(progress, range, ['115svh', `${cy}svh`]);
  const rotate = useTransform(progress, range, [side * 48, rot]);
  const scale = useTransform(progress, range, [1.5, 1]);
  const area = tall ? 'min(62vw, 34svh)' : 'min(31vw, 58svh)';
  const width = photo.ratio === 1 ? `calc(${area} * 0.86)` : area;
  return (
    <motion.button
      type="button"
      onClick={onOpen}
      aria-label={`Open photo: ${photo.alt}`}
      style={reduced ? { x: `${cx}vw`, y: `${cy}svh`, rotate: rot, width, aspectRatio: photo.ratio } : { x, y, rotate, scale, width, aspectRatio: photo.ratio }}
      className="group absolute top-1/2 left-1/2 cursor-pointer outline-none will-change-transform focus-visible:z-10"
    >
      <span className="absolute inset-0 block -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[3px] border-[clamp(5px,0.7vw,12px)] border-white bg-white shadow-[0_18px_44px_rgba(45,32,100,0.38)] ring-[#2b3a9c] transition-transform duration-500 group-hover:-translate-y-[54%] group-hover:scale-105 group-focus-visible:ring-4">
        <img src={photo.src} alt={photo.alt} className="h-full w-full object-cover" />
      </span>
    </motion.button>
  );
}

function Lightbox({ index, setIndex }) {
  const ref = useRef(null);
  const open = index !== null;
  useEffect(() => {
    const d = ref.current;
    if (open && !d.open) {
      d.showModal();
      pauseScroll();
    }
    if (!open) {
      if (d.open) d.close();
      resumeScroll();
    }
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
          <motion.img
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            src={PHOTOS[index].src}
            alt={PHOTOS[index].alt}
            className="block max-h-[calc(100svh-9.5rem)] max-w-[92vw] rounded-md border-4 border-[#fdf9f0]"
          />
          <button type="button" aria-label="Previous photo" onClick={() => step(-1)} className={`${btn} -bottom-14 left-[calc(50%-80px)]`}><ChevronLeft /></button>
          <button type="button" aria-label="Close" onClick={() => setIndex(null)} className={`${btn} -bottom-14 left-[calc(50%-22px)]`}><X /></button>
          <button type="button" aria-label="Next photo" onClick={() => step(1)} className={`${btn} -bottom-14 left-[calc(50%+36px)]`}><ChevronRight /></button>
        </>
      )}
    </dialog>
  );
}

export default function GallerySection() {
  const { galleryHeading } = WEDDING_DATA;
  const [open, setOpen] = useState(null);
  const [ref, p] = useSectionProgress(['start end', 'end end']);
  const tall = useTall();
  const reduced = useReducedMotion();
  // the heading starts large in the middle and lifts to the top as the photos land
  const headY = useTransform(p, [0.12, 0.27], reduced ? ['0svh', '0svh'] : ['34svh', '0svh']);
  const headScale = useTransform(p, [0.12, 0.27], reduced ? [1, 1] : [1.45, 1]);

  return (
    <section ref={ref} id="gallery" className="relative -mt-px h-[420svh] bg-gradient-to-b from-[#efe4f4] to-[#ede3f5]">
      <div className="sticky top-0 h-svh overflow-clip">
        <motion.h2
          style={{ y: headY, scale: headScale }}
          className="font-gilda absolute inset-x-0 top-[4svh] px-4 text-center text-[clamp(1.6rem,min(6.6vw,7svh),3.6rem)] leading-tight text-[#2b3a9c]"
        >
          <Letters text={galleryHeading.line1} /> <br className="hidden portrait:block" />
          <Letters text={galleryHeading.line2} delay={0.2} />
        </motion.h2>
        {PHOTOS.map((photo, i) => (
          <Print key={photo.src} photo={photo} index={i} progress={p} tall={tall} reduced={reduced} onOpen={() => setOpen(i)} />
        ))}
      </div>
      <Lightbox index={open} setIndex={setOpen} />
    </section>
  );
}
