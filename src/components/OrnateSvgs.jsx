import React, { useId } from 'react';

/**
 * Tiny swinging golden temple bell used in hero arch and RSVP frame
 */
export function HangingBell({ className = '', side = 'left', chainHeight = 28 }) {
  const uid = useId().replace(/:/g, '');
  const animClass = side === 'left' ? 'animate-bell-left' : 'animate-bell-right';
  const gradId = `bellGold-${uid}`;
  return (
    <svg
      viewBox="0 0 40 90"
      className={`${animClass} ${className}`}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FBE6A4" />
          <stop offset="48%" stopColor="#D7A947" />
          <stop offset="100%" stopColor="#9B6E1D" />
        </linearGradient>
      </defs>
      <line
        x1="20"
        y1="0"
        x2="20"
        y2={chainHeight}
        stroke={`url(#${gradId})`}
        strokeWidth="1.5"
      />
      <circle cx="20" cy={chainHeight + 3} r="2.6" fill={`url(#${gradId})`} />
      <path
        d={`M20 ${chainHeight + 6} C15 ${chainHeight + 10}, 13 ${chainHeight + 22}, 9 ${chainHeight + 31} L31 ${chainHeight + 31} C27 ${chainHeight + 22}, 25 ${chainHeight + 10}, 20 ${chainHeight + 6} Z`}
        fill={`url(#${gradId})`}
        stroke="#8E6519"
        strokeWidth="0.6"
      />
      <ellipse
        cx="20"
        cy={chainHeight + 31.5}
        rx="11.5"
        ry="2.5"
        fill="#A47824"
        stroke="#F6DC92"
        strokeWidth="0.6"
      />
      <circle cx="20" cy={chainHeight + 34} r="2.7" fill="#F2D17B" stroke="#8E6519" strokeWidth="0.5" />
    </svg>
  );
}

/**
 * Ornate golden Trishul crest with optional flowing red cloth ribbon
 */
export function GoldenTrishul({ className = '', withCloth = true }) {
  const uid = useId().replace(/:/g, '');
  const tGrad = `trishulGrad-${uid}`;
  const cGrad = `clothGrad-${uid}`;
  return (
    <svg viewBox="0 0 80 120" className={className} fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={tGrad} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FCE7A2" />
          <stop offset="50%" stopColor="#D6A63E" />
          <stop offset="100%" stopColor="#94681A" />
        </linearGradient>
        <linearGradient id={cGrad} x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0%" stopColor="#C9332B" />
          <stop offset="60%" stopColor="#E1493B" />
          <stop offset="100%" stopColor="#991E19" />
        </linearGradient>
      </defs>
      {withCloth && (
        <path
          d="M42 56 C55 58, 67 51, 74 44 C70 55, 65 62, 56 66 C63 72, 68 80, 71 91 C62 84, 54 74, 41 64 Z"
          fill={`url(#${cGrad})`}
          opacity="0.92"
        />
      )}
      <line x1="40" y1="10" x2="40" y2="112" stroke={`url(#${tGrad})`} strokeWidth="3.6" strokeLinecap="round" />
      <path d="M40 5 L35 20 L40 16 L45 20 Z" fill={`url(#${tGrad})`} />
      <path
        d="M21 28 C18 44, 24 54, 40 55 C56 54, 62 44, 59 28 C55 38, 50 47, 40 48 C30 47, 25 38, 21 28 Z"
        fill={`url(#${tGrad})`}
      />
      <path d="M21 28 L17 20 L25 27 Z" fill={`url(#${tGrad})`} />
      <path d="M59 28 L63 20 L55 27 Z" fill={`url(#${tGrad})`} />
      <ellipse cx="40" cy="56" rx="6" ry="2.6" fill="#FCE7A2" stroke="#9A6D1B" strokeWidth="0.6" />
      <ellipse cx="40" cy="61" rx="4.5" ry="2" fill="#B58429" />
    </svg>
  );
}

/**
 * Delicate lavender & blush floral cluster used at arch corners
 */
export function LotusFloralCluster({ className = '', flip = false }) {
  return (
    <svg
      viewBox="0 0 120 70"
      className={className}
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
      fill="none"
      aria-hidden="true"
    >
      <path d="M22 44 C10 38, 4 28, 6 20 C16 24, 24 32, 28 42 Z" fill="#89A487" opacity="0.85" />
      <path d="M62 42 C78 44, 92 52, 98 62 C82 60, 68 54, 58 46 Z" fill="#7C987A" opacity="0.82" />
      <path d="M40 36 C36 20, 46 10, 56 8 C54 20, 48 30, 44 38 Z" fill="#9BB597" opacity="0.78" />
      <path d="M8 52 C32 46, 70 42, 114 48" stroke="#D7B160" strokeWidth="1.2" opacity="0.85" />
      <g transform="translate(48,34)">
        <ellipse cx="0" cy="0" rx="14" ry="8" transform="rotate(-38)" fill="#B59AD1" />
        <ellipse cx="0" cy="0" rx="14" ry="8" transform="rotate(38)" fill="#A98BC7" />
        <ellipse cx="0" cy="0" rx="15" ry="8.5" transform="rotate(-12)" fill="#CDB7E4" />
        <ellipse cx="0" cy="0" rx="15" ry="8.5" transform="rotate(14)" fill="#C4ACE0" />
        <ellipse cx="0" cy="-2" rx="10" ry="11" fill="#E3D5F2" />
        <circle cx="0" cy="0" r="4.2" fill="#EBC56B" />
      </g>
      <g transform="translate(80,44)">
        <ellipse cx="0" cy="0" rx="9" ry="5.5" transform="rotate(-24)" fill="#D9B4D4" />
        <ellipse cx="0" cy="0" rx="9" ry="5.5" transform="rotate(24)" fill="#C49AC5" />
        <circle cx="0" cy="0" r="2.6" fill="#F2D17A" />
      </g>
      <g transform="translate(22,42)">
        <circle cx="-4" cy="-2" r="4.5" fill="#D8C6EB" />
        <circle cx="4" cy="-2" r="4.5" fill="#C6AEDF" />
        <circle cx="0" cy="3" r="4.5" fill="#E4D6F3" />
        <circle cx="0" cy="0" r="2.3" fill="#EBC56B" />
      </g>
    </svg>
  );
}

/**
 * Tiny glowing golden crescent moon perched above the Ganesha invitation dome
 */
export function CrescentMoonCrest({ className = '' }) {
  return (
    <svg viewBox="0 0 64 56" className={className} fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="moonGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF5C8" stopOpacity="0.9" />
          <stop offset="55%" stopColor="#F0CA6C" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#F0CA6C" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="moonGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF6D1" />
          <stop offset="55%" stopColor="#F2CE74" />
          <stop offset="100%" stopColor="#C99834" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="28" r="26" fill="url(#moonGlow)" />
      <path
        d="M17 20 C17 34, 29 44, 43 40 C49 38, 53 33, 54 27 C49 34, 40 37, 32 34 C24 31, 19 25, 19 16 C19 13, 20 10, 22 8 C19 11, 17 15, 17 20 Z"
        fill="url(#moonGold)"
      />
    </svg>
  );
}

/**
 * Thin horizontal golden divider with central diamond star ornament
 */
export function GoldDivider({ className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-[1px] flex-1 max-w-[180px] bg-gradient-to-r from-transparent via-[#dcb764] to-[#cfa342]" />
      <svg viewBox="0 0 28 28" className="h-4 w-4 shrink-0 text-[#d8af54]" fill="currentColor">
        <path d="M14 1 L16.8 11.2 L27 14 L16.8 16.8 L14 27 L11.2 16.8 L1 14 L11.2 11.2 Z" />
      </svg>
      <span className="h-[1px] flex-1 max-w-[180px] bg-gradient-to-l from-transparent via-[#dcb764] to-[#cfa342]" />
    </div>
  );
}

/**
 * Event Card ornate scalloped-ogee-arch lotus frame with faint golden Himalayan peaks inside
 */
export function EventLotusCard({ title, date, location, time, onClick }) {
  const uid = useId().replace(/:/g, '');
  const evGold = `eventGold-${uid}`;
  const cBg = `cardCreamBg-${uid}`;
  const cBorder = `cardGoldBorder-${uid}`;
  const pGold = `peakGold-${uid}`;
  const lClip = `lotusClip-${uid}`;
  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative w-full max-w-[340px] cursor-pointer text-center transition-transform duration-500 hover:-translate-y-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e8c97a]"
    >
      <svg
        viewBox="0 0 60 32"
        className="mx-auto -mb-2.5 h-7 w-14 relative z-20 drop-shadow-sm"
        fill="none"
        aria-hidden="true"
      >
        <path d="M30 2 C25 11, 22 18, 22 25 L38 25 C38 18, 35 11, 30 2 Z" fill={`url(#${evGold})`} />
        <path d="M30 2 C22 10, 14 18, 12 27 C20 26, 25 26, 30 26 C35 26, 40 26, 48 27 C46 18, 38 10, 30 2 Z" fill="#D4A43F" opacity="0.35" />
        <defs>
          <linearGradient id={evGold} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFF0B8" />
            <stop offset="55%" stopColor="#DEB252" />
            <stop offset="100%" stopColor="#A97B23" />
          </linearGradient>
        </defs>
        <path d="M10 29 C22 27, 38 27, 50 29" stroke="#C9993A" strokeWidth="1.4" strokeLinecap="round" />
      </svg>

      <div className="relative px-7 py-12 sm:px-9 sm:py-14">
        <svg
          viewBox="0 0 340 280"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_14px_34px_rgba(68,52,118,0.28)]"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={cBg} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFDF8" />
              <stop offset="68%" stopColor="#FBF3E2" />
              <stop offset="100%" stopColor="#F2DFBA" />
            </linearGradient>
            <linearGradient id={cBorder} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F5D98E" />
              <stop offset="50%" stopColor="#CFA03E" />
              <stop offset="100%" stopColor="#EBC975" />
            </linearGradient>
            <linearGradient id={pGold} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#C9973B" stopOpacity="0.48" />
              <stop offset="55%" stopColor="#DFBB6A" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#EED6A1" stopOpacity="0.08" />
            </linearGradient>
            <clipPath id={lClip}>
              <path d="M170 8 C154 24, 134 32, 108 32 C68 32, 42 54, 42 94 C26 112, 16 128, 12 142 C16 156, 26 172, 42 190 C42 230, 68 248, 108 248 C134 248, 154 256, 170 272 C186 256, 206 248, 232 248 C272 248, 298 230, 298 190 C314 172, 324 156, 328 142 C324 128, 314 112, 298 94 C298 54, 272 32, 232 32 C206 32, 186 24, 170 8 Z" />
            </clipPath>
          </defs>

          <path
            d="M170 8 C154 24, 134 32, 108 32 C68 32, 42 54, 42 94 C26 112, 16 128, 12 142 C16 156, 26 172, 42 190 C42 230, 68 248, 108 248 C134 248, 154 256, 170 272 C186 256, 206 248, 232 248 C272 248, 298 230, 298 190 C314 172, 324 156, 328 142 C324 128, 314 112, 298 94 C298 54, 272 32, 232 32 C206 32, 186 24, 170 8 Z"
            fill={`url(#${cBg})`}
            stroke={`url(#${cBorder})`}
            strokeWidth="3.2"
          />

          <g clipPath={`url(#${lClip})`}>
            <path
              d="M0 245 L52 195 L88 220 L140 168 L178 198 L216 172 L262 212 L298 188 L340 236 L340 280 L0 280 Z"
              fill={`url(#${pGold})`}
            />
            <path
              d="M0 258 L64 216 L112 240 L170 194 L228 238 L278 214 L340 254 L340 280 L0 280 Z"
              fill="#B9872C"
              opacity="0.16"
            />
          </g>

          <path
            d="M170 17 C155 31, 136 39, 110 39 C74 39, 50 58, 50 96 C35 114, 26 129, 22 142 C26 155, 35 170, 50 188 C50 226, 74 241, 110 241 C136 241, 155 249, 170 263 C185 249, 204 241, 230 241 C266 241, 290 226, 290 188 C305 170, 314 155, 318 142 C314 129, 305 114, 290 96 C290 58, 266 39, 230 39 C204 39, 185 31, 170 17 Z"
            stroke="#DFB962"
            strokeWidth="1.2"
            opacity="0.88"
          />

          <circle cx="10" cy="142" r="2.8" fill="#DFB85A" />
          <circle cx="330" cy="142" r="2.8" fill="#DFB85A" />
        </svg>

        <div className="relative z-10 flex flex-col items-center justify-center">
          <h3 className="font-display text-[1.95rem] italic font-semibold tracking-tight text-[#b6882e] transition-colors group-hover:text-[#966d1d] sm:text-[2.15rem]">
            {title}
          </h3>
          <div className="my-2 h-[1px] w-10 bg-gradient-to-r from-transparent via-[#d4a94d] to-transparent" />
          <p className="font-display text-[1.08rem] font-semibold text-[#6b532d] sm:text-[1.15rem]">
            {date}
          </p>
          <p className="font-display mt-0.5 text-[1rem] font-medium text-[#7c6540]">
            {location}
          </p>
          <p className="font-display mt-0.5 text-[0.98rem] italic text-[#8a7047]">
            {time}
          </p>
        </div>
      </div>
    </button>
  );
}
