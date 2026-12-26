import React from 'react';
import ganeshaBlue from '../assets/ganesha-blue.webp';
import { InvocationArch, OutlineBell } from './VideoOrnaments';
import { Reveal } from './Shared';
import { Letters, Mandala, useSectionProgress } from './Motion';
import { WEDDING_DATA } from '../data/weddingData';

function Person({ person }) {
  return (
    <>
      <h2 className="font-gilda text-[clamp(3.2rem,8vw,6rem)] leading-none text-[#2b3a9c]">
        <Letters text={person.firstName} stagger={0.09} />
      </h2>
      <Reveal className="font-garamond mt-4 text-[clamp(0.8rem,3.7vw,1.25rem)] leading-snug font-medium text-[#5b4a3a]">
        {person.lines.map((l) => (
          <p key={l} className="text-balance">{l}</p>
        ))}
      </Reveal>
    </>
  );
}

export default function InvocationSection() {
  const { invocation, groom, bride } = WEDDING_DATA;
  const [ref, p] = useSectionProgress(['start end', 'end start']);

  return (
    <section ref={ref} id="blessings" className="relative -mt-px w-full overflow-hidden bg-gradient-to-b from-[#b2a5da] to-[#9fa4c7] px-3 pt-[18svh] pb-[24svh] sm:px-6">
      {['left-[5%]', 'right-[5%]'].map((pos) => (
        <div key={pos} className={`pointer-events-none absolute top-0 ${pos} hidden gap-5 text-white/70 min-[1180px]:flex`} aria-hidden="true">
          <OutlineBell chain={170} className="h-72 w-11" />
          <OutlineBell chain={90} className="h-48 w-11" />
        </div>
      ))}

      <Mandala progress={p} turn={220} className="absolute top-[6svh] left-1/2 -ml-[min(85vw,46rem)] w-[min(170vw,92rem)] max-w-none text-[#fbe9bd]/60" />

      <div className="relative mx-auto w-full max-w-[53.75rem] drop-shadow-[0_26px_40px_rgba(52,40,110,0.25)]">
        <InvocationArch className="block w-full" />
        <div className="relative -mt-px rounded-b-[28px] border-x-[3px] border-b-[3px] border-[#d9ab52] bg-[#fdf9f0] px-3.5 pb-14 text-center sm:px-14 sm:pb-20">
          <span className="pointer-events-none absolute inset-x-[7px] top-0 bottom-[7px] rounded-b-[20px] border-x border-b border-[#e6cb8e] [mask-image:linear-gradient(to_bottom,transparent,black_160px)]" />

          <div className="relative -mt-[3%] flex flex-col items-center">
            <Reveal as="p" className="font-devanagari text-[clamp(1.05rem,1.6vw,1.3rem)] font-semibold text-[#a3302b]">
              {invocation.header}
            </Reveal>
            <Reveal className="relative mt-5 w-[clamp(10.5rem,26vw,15rem)]">
              <Mandala progress={p} turn={-300} className="absolute top-1/2 left-1/2 -mt-[95%] -ml-[95%] w-[190%] max-w-none text-[#d9ab52]/45" />
              <img src={ganeshaBlue} alt="Lord Ganesha seated on a lotus" className="relative block w-full" />
            </Reveal>
            <Reveal className="font-devanagari mt-7 space-y-1 text-[clamp(1.05rem,1.9vw,1.4rem)] leading-relaxed font-medium text-[#2b3a9c]">
              <p>{invocation.shlokaLine1}</p>
              <p>{invocation.shlokaLine2}</p>
            </Reveal>

            <Reveal as="p" className="font-garamond mt-12 text-[clamp(1.4rem,2.2vw,1.8rem)] font-semibold text-[#a3302b]">
              {invocation.blessingsTitle}
            </Reveal>
            <Reveal className="font-garamond mt-3 text-[clamp(0.8rem,3.7vw,1.3rem)] leading-snug font-medium text-[#5b4a3a]">
              {invocation.blessingsLines.map((l) => (
                <p key={l} className="text-balance">{l}</p>
              ))}
            </Reveal>
            <Reveal as="p" className="font-garamond mt-9 max-w-[30ch] text-[clamp(1.2rem,1.9vw,1.55rem)] leading-snug text-balance text-[#3b3d6d]">
              {invocation.inviteParagraph.join(' ')}
            </Reveal>

            <div className="mt-12">
              <Person person={groom} />
              <Reveal className="font-script my-7 text-[clamp(2.4rem,4vw,3.4rem)] leading-none text-[#c08a2c]">with</Reveal>
              <Person person={bride} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
