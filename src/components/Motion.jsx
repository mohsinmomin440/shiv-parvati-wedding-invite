import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import fog from '../assets/fog.webp';

/** Letters rise out of a hidden line one after another */
export function Letters({ text, className = '', delay = 0, stagger = 0.045, animate }) {
  const letter = {
    hidden: { y: '115%', rotate: 9 },
    show: { y: '0%', rotate: 0, transition: { duration: 0.95, ease: [0.16, 1, 0.3, 1] } },
  };
  const trigger = animate === undefined ? { whileInView: 'show', viewport: { once: true, amount: 0.4 } } : { animate: animate ? 'show' : 'hidden' };
  return (
    <motion.span
      initial="hidden"
      {...trigger}
      transition={{ delayChildren: delay, staggerChildren: stagger }}
      className={`inline-block ${className}`}
    >
      <span className="sr-only">{text}</span>
      {text.split(' ').map((word, w, all) => (
        <React.Fragment key={w}>
          <span aria-hidden="true" className="inline-flex overflow-hidden px-[0.06em] pt-[0.12em] pb-[0.2em] -mx-[0.06em] -mt-[0.12em] -mb-[0.2em]">
            {[...word].map((c, i) => (
              <motion.span key={i} variants={letter} className="inline-block origin-bottom-left will-change-transform">
                {c}
              </motion.span>
            ))}
          </span>
          {w < all.length - 1 && ' '}
        </React.Fragment>
      ))}
    </motion.span>
  );
}

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

/** Words light up with the scroll. Lines may be passed as an array. */
export function ScrollWords({ lines, progress, from = 0, to = 1, lineClassName = '' }) {
  const list = Array.isArray(lines) ? lines : [lines];
  const total = list.reduce((n, l) => n + l.split(' ').length, 0);
  let k = 0;
  return list.map((line, i) => (
    <span key={i} className={`block ${lineClassName}`}>
      {line.split(' ').map((w, j) => {
        const a = from + ((to - from) * k) / total;
        k += 1;
        return (
          <Word key={j} progress={progress} range={[a, Math.min(to, a + ((to - from) * 4) / total)]}>
            {w}
          </Word>
        );
      })}
    </span>
  ));
}

/**
 * Scroll progress (0 to 1) of an element.
 * The identity transform matters: raw scrollYProgress lets the browser run opacity on a native
 * scroll timeline, which falls back to the start value after the last keyframe.
 */
export function useProgressOf(ref, offset) {
  const { scrollYProgress } = useScroll({ target: ref, offset });
  return useTransform(scrollYProgress, (v) => v);
}

/** true on portrait screens */
export function useTall() {
  const q = '(max-aspect-ratio: 1/1)';
  const [tall, setTall] = useState(() => window.matchMedia(q).matches);
  useEffect(() => {
    const mq = window.matchMedia(q);
    const on = () => setTall(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return tall;
}

export function useSectionProgress(offset = ['start start', 'end end']) {
  const ref = useRef(null);
  return [ref, useProgressOf(ref, offset)];
}

/** Vertical parallax for whatever is inside. speed > 0 floats up faster than the page. */
export function Parallax({ speed = 0.15, rotate = 0, className = '', children }) {
  const [ref, p] = useSectionProgress(['start end', 'end start']);
  const y = useTransform(p, [0, 1], [`${speed * 50}vh`, `${speed * -50}vh`]);
  const r = useTransform(p, [0, 1], [rotate, -rotate]);
  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y, rotate: r }}>{children}</motion.div>
    </div>
  );
}

/** Bank of clouds lying over the join between two scenes; the two layers drift apart on scroll */
export function CloudSeam({ className = '' }) {
  const [ref, p] = useSectionProgress(['start end', 'end start']);
  const left = useTransform(p, [0, 1], ['6%', '-22%']);
  const right = useTransform(p, [0, 1], ['-8%', '22%']);
  return (
    <div ref={ref} aria-hidden="true" className={`pointer-events-none relative z-20 h-0 w-full ${className}`}>
      <div className="absolute inset-x-0 -top-[22svh] h-[44svh] overflow-x-clip">
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,rgba(214,205,236,0.9)_38%,rgba(214,205,236,0.9)_62%,transparent)]" />
        <motion.img src={fog} alt="" style={{ x: left }} className="absolute top-0 -left-[80%] h-full w-[260%] max-w-none sm:-left-[30%] sm:w-[125%]" />
        <motion.img src={fog} alt="" style={{ x: right, scaleX: -1 }} className="absolute top-[8%] -right-[80%] h-full w-[260%] max-w-none sm:-right-[30%] sm:w-[125%]" />
      </div>
    </div>
  );
}

/** Slowly turning gold mandala, driven by the scroll */
export function Mandala({ progress, className = '', turn = 120 }) {
  const rotate = useTransform(progress, [0, 1], [0, turn]);
  const ring = (n, d, extra = {}) =>
    Array.from({ length: n }, (_, i) => <path key={i} d={d} transform={`rotate(${(360 / n) * i} 200 200)`} {...extra} />);
  return (
    <motion.svg style={{ rotate }} viewBox="0 0 400 400" className={className} fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
      <circle cx="200" cy="200" r="58" />
      <circle cx="200" cy="200" r="64" strokeDasharray="2 5" />
      {ring(12, 'M200 142 C184 122 186 102 200 88 C214 102 216 122 200 142 Z')}
      <circle cx="200" cy="200" r="113" />
      {ring(24, 'M200 87 C190 76 191 62 200 52 C209 62 210 76 200 87 Z')}
      {ring(24, 'M200 82 L200 62', { strokeWidth: 0.7, transform: undefined })}
      <circle cx="200" cy="200" r="149" />
      <circle cx="200" cy="200" r="154" strokeDasharray="1 6" strokeWidth="2" strokeLinecap="round" />
      {ring(36, 'M187 46 Q200 14 213 46')}
      {ring(36, 'M200 24 L200 14')}
      {ring(36, 'M200 9 m-2.4 0 a2.4 2.4 0 1 0 4.8 0 a2.4 2.4 0 1 0 -4.8 0', { fill: 'currentColor', stroke: 'none' })}
    </motion.svg>
  );
}

/** Thin gold line at the top of the page that fills as the story moves on */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  return <motion.div aria-hidden="true" style={{ scaleX }} className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-gradient-to-r from-[#c9933a] via-[#ffe7a6] to-[#d9ab52]" />;
}
