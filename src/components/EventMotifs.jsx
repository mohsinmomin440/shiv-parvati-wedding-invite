import React from 'react';
import { motion } from 'framer-motion';

/** Gold line drawings, one per celebration. Each draws itself when its card comes into view. */
const MOTIFS = {
  rings: ['M46 46 a26 26 0 1 0 .1 0', 'M46 52 a20 20 0 1 0 .1 0', 'M76 54 a26 26 0 1 0 .1 0', 'M76 60 a20 20 0 1 0 .1 0', 'M36 26 L41 18 H51 L56 26 L46 44 Z M36 26 H56 M41 18 L43 26 L46 44 L49 26 L51 18', 'M46 6 V11 M29 11 L33 15 M63 11 L59 15'],
  hand: ['M44 108 V88 C30 78 26 66 24 52 C23 45 30 43 32 50 L38 64 V26 C38 19 47 19 47 26 V54 V17 C47 10 56 10 56 17 V54 V20 C56 13 65 13 65 20 V56 V30 C65 23 74 23 74 30 V66 C78 58 84 54 90 56 C94 58 92 62 89 66 C82 80 78 86 74 90 V108', 'M56 82 a9 9 0 1 0 .1 0', 'M56 60 V56 M56 86 V90 M43 73 H39 M69 73 H73 M47 64 L44 61 M65 64 L68 61 M47 82 L44 85 M65 82 L68 85', 'M56 77 a4 4 0 1 0 .1 0', 'M42 100 H76 M42 104 H76'],
  kalash: ['M36 62 C26 76 30 100 48 104 H72 C90 100 94 76 84 62 Z', 'M40 62 H80 M44 54 H76 L80 62 M40 62 L44 54', 'M60 54 C50 46 50 34 60 24 C70 34 70 46 60 54 Z', 'M50 54 C36 52 28 42 26 30 C40 32 50 42 54 52', 'M70 54 C84 52 92 42 94 30 C80 32 70 42 66 52', 'M32 78 H88 M34 88 H86', 'M60 78 L66 83 L60 88 L54 83 Z', 'M50 104 L46 110 H74 L70 104'],
  dhol: ['M34 38 C22 48 22 76 34 86', 'M34 38 C46 48 46 76 34 86', 'M86 38 C98 48 98 76 86 86', 'M86 38 C74 48 74 76 86 86', 'M34 38 C50 30 70 30 86 38', 'M34 86 C50 94 70 94 86 86', 'M43 55 L52 33 L60 91 L68 33 L77 55', 'M43 70 L52 91 L60 33 L68 91 L77 70', 'M14 26 L30 50 M106 26 L90 50', 'M56 14 V22 M46 17 L48 24 M66 17 L64 24'],
  mandap: ['M18 108 V46 M102 108 V46 M26 108 V46 M94 108 V46', 'M12 46 H108', 'M14 46 C30 40 52 28 60 10 C68 28 90 40 106 46', 'M60 10 V3 M57 6 H63', 'M26 46 Q34 60 43 46 Q51 60 60 46 Q69 60 77 46 Q86 60 94 46', 'M44 100 H76 L72 108 H48 Z', 'M60 98 C46 90 54 80 58 68 C64 78 74 86 66 96 C64 98 62 98 60 98 Z', 'M60 96 C55 92 58 87 60 83 C63 88 65 92 60 96'],
  lamp: ['M60 6 V20', 'M42 20 H78 L74 28 H46 Z', 'M46 28 C28 40 28 74 46 86 H74 C92 74 92 40 74 28', 'M54 28 C46 44 46 70 54 86 M66 28 C74 44 74 70 66 86', 'M46 86 H74 L70 94 H50 Z', 'M60 94 V110 M52 94 V104 M68 94 V104', 'M60 70 C54 65 57 58 60 50 C63 58 66 65 60 70 Z', 'M33 57 H87'],
};

export function EventMotif({ name, className = '' }) {
  return (
    <motion.svg
      viewBox="0 0 120 116"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.8 }}
      transition={{ staggerChildren: 0.12, delayChildren: 0.15 }}
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {(MOTIFS[name] || MOTIFS.lamp).map((d) => (
        <motion.path
          key={d}
          d={d}
          variants={{ hidden: { pathLength: 0, opacity: 0 }, show: { pathLength: 1, opacity: 1, transition: { duration: 1.3, ease: 'easeInOut' } } }}
        />
      ))}
    </motion.svg>
  );
}
