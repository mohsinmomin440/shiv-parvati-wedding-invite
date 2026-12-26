import React, { useMemo } from 'react';

/**
 * Subtle animated pink blossom petals drifting gracefully across hero & transitions
 */
export function FallingPetals({ count = 12 }) {
  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, idx) => ({
        id: idx,
        left: `${(idx * 8.7 + 4) % 94}%`,
        size: 8 + (idx % 4) * 3,
        duration: `${12 + (idx % 5) * 3.2}s`,
        delay: `${-(idx * 1.9)}s`,
        driftX: `${(idx % 2 === 0 ? 1 : -1) * (45 + (idx % 4) * 20)}px`,
        color: idx % 3 === 0 ? '#f6cdd7' : idx % 3 === 1 ? '#f2b8c9' : '#fae2e8',
      })),
    [count]
  );

  return (
    <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden" aria-hidden="true">
      {petals.map((petal) => (
        <span
          key={petal.id}
          className="animate-petal absolute top-0 rounded-tl-full rounded-br-full opacity-0"
          style={{
            left: petal.left,
            width: `${petal.size}px`,
            height: `${petal.size * 0.68}px`,
            backgroundColor: petal.color,
            boxShadow: '0 2px 6px rgba(190,120,145,0.2)',
            '--petal-dur': petal.duration,
            '--petal-delay': petal.delay,
            '--drift-x': petal.driftX,
          }}
        />
      ))}
    </div>
  );
}

/**
 * Twinkling stars overlay for twilight Kailash scenes
 */
export function TwinklingStars({ count = 24 }) {
  const stars = useMemo(
    () =>
      Array.from({ length: count }, (_, idx) => ({
        id: idx,
        left: `${(idx * 13.7 + 3) % 96}%`,
        top: `${(idx * 9.3 + 4) % 58}%`,
        size: idx % 4 === 0 ? 3 : 2,
        dur: `${2.8 + (idx % 5) * 0.9}s`,
        delay: `${-(idx * 0.6)}s`,
      })),
    [count]
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {stars.map((star) => (
        <span
          key={star.id}
          className="animate-twinkle absolute rounded-full bg-white"
          style={{
            left: star.left,
            top: star.top,
            width: `${star.size}px`,
            height: `${star.size}px`,
            boxShadow: '0 0 8px rgba(255,255,255,0.9)',
            '--twinkle-dur': star.dur,
            '--twinkle-delay': star.delay,
          }}
        />
      ))}
    </div>
  );
}
