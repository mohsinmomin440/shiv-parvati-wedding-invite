import React, { useId } from 'react';
import { motion } from 'framer-motion';

/** Fade + rise once when scrolled into view */
export function Reveal({ as = 'div', delay = 0, y = 28, className = '', children, ...rest }) {
  const Tag = motion[as];
  return (
    <Tag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export const ARCH_PATH =
  'M0.5,0 C0.475,0.05 0.39,0.075 0.31,0.1 C0.2,0.135 0.17,0.165 0.12,0.195 C0.05,0.235 0,0.26 0,0.33 L0,1 L1,1 L1,0.33 C1,0.26 0.95,0.235 0.88,0.195 C0.83,0.165 0.8,0.135 0.69,0.1 C0.61,0.075 0.525,0.05 0.5,0 Z';

/** Temple-arch picture frame with a double gold border */
export function ArchPhoto({ src, alt, className = '', imgClassName = '' }) {
  const id = `arch-${useId().replace(/[^\w-]/g, '')}`;
  const clip = { clipPath: `url(#${id})` };
  return (
    <div className={`relative aspect-[3/4] w-full drop-shadow-[0_22px_34px_rgba(52,40,110,0.28)] ${className}`}>
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <clipPath id={id} clipPathUnits="objectBoundingBox">
          <path d={ARCH_PATH} />
        </clipPath>
      </svg>
      <div className="absolute inset-0 bg-[linear-gradient(135deg,#f7dc96,#c9933a_40%,#f3d286_65%,#b9812c)]" style={clip} />
      <div className="absolute inset-[4px] bg-[#fdf8ec]" style={clip} />
      <div className="absolute inset-[11px] overflow-hidden bg-[#d9b768]" style={clip}>
        <div className="absolute inset-[1.5px] overflow-hidden" style={clip}>
          <img src={src} alt={alt} loading="lazy" className={`h-full w-full object-cover ${imgClassName}`} />
        </div>
      </div>
    </div>
  );
}
