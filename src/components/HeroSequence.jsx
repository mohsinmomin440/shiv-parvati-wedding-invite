import React from 'react';
import { motion, useReducedMotion, useTransform } from 'framer-motion';
import heroTwilight from '../assets/hero-twilight.webp';
import shivParvatiKailash from '../assets/shiv-parvati-kailash.webp';
import fog from '../assets/fog.webp';
import { TwinklingStars } from './AmbientEffects';
import { Letters, useSectionProgress } from './Motion';
import { WEDDING_DATA } from '../data/weddingData';

const NAME =
  'font-gilda text-[clamp(2.4rem,min(14vw,12.5svh),6.6rem)] leading-[0.95] text-white drop-shadow-[0_4px_22px_rgba(20,26,90,0.6)]';

/**
 * One continuous camera move, driven by the scroll:
 * starry sky -> push in on Kailash -> through the clouds -> Shiv & Parvati
 */
export default function HeroSequence({ entered = false }) {
  const { groom, bride, heroBlessing } = WEDDING_DATA;
  const [ref, p] = useSectionProgress();
  const reduced = useReducedMotion();

  const skyScale = useTransform(p, [0, 0.5], [1, reduced ? 1 : 2.1]);
  const skyOpacity = useTransform(p, [0.36, 0.5], [1, 0]);
  const namesY = useTransform(p, [0, 0.26], ['0svh', '-16svh']);
  const namesScale = useTransform(p, [0, 0.26], [1, reduced ? 1 : 1.35]);
  const namesOpacity = useTransform(p, [0.08, 0.25], [1, 0]);
  const hint = useTransform(p, [0, 0.05], [1, 0]);

  const cloudOpacity = useTransform(p, [0.12, 0.34, 0.5, 0.74], [0, 1, 1, 0]);
  const cloudL = useTransform(p, [0.12, 0.42, 0.78], ['-60%', '-8%', '-95%']);
  const cloudR = useTransform(p, [0.12, 0.42, 0.78], ['60%', '8%', '95%']);
  const cloudUp = useTransform(p, [0.12, 0.42, 0.78], ['70%', '0%', '45%']);
  const cloudScale = useTransform(p, [0.12, 0.78], [1, 1.7]);
  const white = useTransform(p, [0.3, 0.43, 0.6], [0, 0.85, 0]);

  const coupleScale = useTransform(p, [0.4, 0.95], [reduced ? 1 : 1.45, 1]);
  const coupleOpacity = useTransform(p, [0.4, 0.46], [0, 1]);
  const blessOpacity = useTransform(p, [0.74, 0.86], [0, 1]);
  const blessY = useTransform(p, [0.74, 0.9], [40, 0]);

  return (
    <section ref={ref} id="home" className="relative h-[360svh] w-full bg-[#a6a5c5]">
      <div className="sticky top-0 h-svh min-h-[300px] w-full overflow-hidden bg-[#2f3a78]">
        {/* Shiv & Parvati wait behind the clouds */}
        <motion.div style={{ opacity: coupleOpacity, scale: coupleScale }} className="absolute inset-0 origin-[52%_35%] will-change-transform">
          <img src={shivParvatiKailash} alt="Lord Shiva and Goddess Parvati seated on Mount Kailash with Nandi and a glowing diya" className="h-full w-full object-cover object-[50%_40%]" />
        </motion.div>

        {/* Sky */}
        <motion.div style={{ scale: skyScale, opacity: skyOpacity }} className="absolute inset-0 origin-[50%_52%] will-change-transform">
          <motion.img
            src={heroTwilight}
            alt="Starry twilight over Mount Kailash with a golden Trishul"
            initial={{ y: '0%', scale: 1.22 }}
            animate={entered ? { y: '-15%', scale: 1 } : { y: '0%', scale: 1.22 }}
            transition={{ duration: 3.4, delay: 0.9, ease: [0.45, 0, 0.2, 1] }}
            className="absolute inset-x-0 top-0 h-[134%] w-full origin-top object-cover object-[44%_50%] sm:object-center"
          />
          <TwinklingStars count={36} />
          <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-[#1f2a6a]/45 to-transparent" />
        </motion.div>

        <motion.div style={{ y: namesY, scale: namesScale, opacity: namesOpacity }} className="absolute inset-x-0 top-[9%] origin-top will-change-transform">
          <h1 className="flex flex-col items-center text-center">
            <Letters text={groom.firstName} animate={entered} delay={2.4} stagger={0.09} className={NAME} />
            <motion.span
              initial={{ opacity: 0, scale: 0.5 }}
              animate={entered ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.9, delay: 3, ease: [0.16, 1, 0.3, 1] }}
              className="font-script my-1 text-[clamp(1.5rem,min(8vw,6svh),3.4rem)] leading-none text-[#fbe3a6] drop-shadow-[0_3px_12px_rgba(20,26,90,0.7)]"
            >
              weds
            </motion.span>
            <Letters text={bride.firstName} animate={entered} delay={3.1} stagger={0.09} className={NAME} />
          </h1>
        </motion.div>

        {/* Clouds close in, then part */}
        <motion.div aria-hidden="true" style={{ opacity: cloudOpacity, scale: cloudScale }} className="pointer-events-none absolute inset-0 will-change-transform">
          <motion.img src={fog} alt="" style={{ x: cloudL }} className="absolute top-[2%] -left-[75%] h-[70%] w-[250%] max-w-none sm:-left-[25%] sm:h-[85%] sm:w-[120%]" />
          <motion.img src={fog} alt="" style={{ x: cloudR, scaleX: -1 }} className="absolute top-[12%] -right-[75%] h-[70%] w-[250%] max-w-none sm:-right-[25%] sm:h-[85%] sm:w-[120%]" />
          <motion.img src={fog} alt="" style={{ y: cloudUp }} className="absolute -bottom-[22%] -left-[75%] h-[75%] w-[250%] max-w-none sm:-left-[15%] sm:h-[80%] sm:w-[130%]" />
        </motion.div>
        <motion.div aria-hidden="true" style={{ opacity: white }} className="pointer-events-none absolute inset-0 bg-[#ece6f6]" />

        <motion.div style={{ opacity: blessOpacity, y: blessY }} className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2c2760]/85 via-[#2c2760]/45 to-transparent px-5 pt-28 pb-[9svh] text-center text-white">
          <p className="font-devanagari text-[clamp(1.3rem,min(5vw,5svh),2.6rem)] font-semibold text-[#fbe3a6]">{heroBlessing.mantra}</p>
          <p className="font-garamond mt-2 text-[clamp(1.05rem,min(3.6vw,3svh),1.6rem)] text-balance">{heroBlessing.line}</p>
        </motion.div>

        <motion.div style={{ opacity: hint }} className="pointer-events-none absolute inset-x-0 bottom-6 z-20 [@media(max-height:480px)]:hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={entered ? { opacity: 1 } : {}}
            transition={{ duration: 1, delay: 4.4 }}
            className="flex flex-col items-center gap-2 text-white"
          >
            <span className="font-garamond text-base drop-shadow-[0_1px_6px_rgba(20,26,90,0.9)]">Scroll to begin</span>
            <motion.span animate={{ y: [0, 9, 0] }} transition={{ duration: 1.6, repeat: Infinity }} className="block h-7 w-[2px] rounded-full bg-white" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
