import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Phone } from 'lucide-react';
import bridalFootGarland from '../assets/bridal-foot-garland.webp';
import { ArchPhoto } from './Shared';
import { Parallax } from './Motion';
import { LotusDivider, RsvpFrame, TrishulDamruCrest } from './VideoOrnaments';
import { WEDDING_DATA } from '../data/weddingData';

const fieldClass =
  'font-ui w-full rounded-full border border-[#e4e0ea] bg-white px-5 py-3 text-sm text-[#3c3550] shadow-[inset_0_1px_3px_rgba(80,60,120,0.06)] placeholder:text-[#a8a2b4] focus:border-[#c9a24a] focus:outline-none focus:ring-2 focus:ring-[#efd593]/50';

export default function RsvpSection() {
  const { rsvp, events, groom, bride } = WEDDING_DATA;
  const [name, setName] = useState('');
  const [eventName, setEventName] = useState('');
  const [people, setPeople] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return setError('Please enter your full name.');
    if (!eventName) return setError('Please select an event.');
    if (!people) return setError('Please select the number of people.');
    setError('');
    const message =
      `🙏 RSVP for ${groom.firstName} & ${bride.firstName}'s wedding\n\n` +
      `Name: ${name.trim()}\nEvent: ${eventName}\nNo. of People: ${people}`;
    window.open(`https://wa.me/${rsvp.whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
  };

  return (
    <section id="rsvp" className="relative -mt-px w-full overflow-x-clip bg-gradient-to-b from-[#dccff0] to-[#d3c8ea] px-4 pt-8 pb-[28svh] sm:px-8 sm:pt-12 sm:pb-[26svh]">
      <div className="mx-auto grid max-w-[72.5rem] items-center gap-40 md:grid-cols-[minmax(0,0.75fr)_minmax(0,1fr)] md:gap-8 lg:gap-16">
      <Parallax speed={0.22} rotate={3} className="mx-auto w-full max-w-[min(27.5rem,72svh)] px-3 sm:px-0">
        <ArchPhoto src={bridalFootGarland} alt="Lord Shiva's hands cradling Goddess Parvati's mehndi-adorned foot with a floral garland" imgClassName="object-[50%_60%]" />
      </Parallax>
      <motion.div
        initial={{ opacity: 0, y: 90, scale: 0.94 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        className="relative mx-auto w-full max-w-[41.25rem]"
      >
        <TrishulDamruCrest withFlowers className="pointer-events-none absolute bottom-full left-1/2 z-20 w-[13.125rem] -translate-x-1/2 translate-y-[3.25rem] drop-shadow-[0_8px_14px_rgba(120,80,30,0.25)]" />

        <div className="relative">
          <RsvpFrame className="absolute inset-0 h-full w-full drop-shadow-[0_18px_40px_rgba(90,70,150,0.18)]" />

          <form onSubmit={handleSubmit} className="relative z-10 mx-auto flex max-w-[32.5rem] flex-col gap-4 px-8 pt-[19%] pb-[24%] sm:px-8 sm:pt-[15%] sm:pb-[18%]">
            <h2 className="font-garamond text-center text-[clamp(1.5rem,2.4vw,2rem)] leading-tight font-semibold text-balance text-[#2b3a9c]">{rsvp.heading}</h2>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full Name"
              aria-label="Full Name"
              className={`${fieldClass} mt-3`}
            />

            <div className="grid grid-cols-1 gap-4 sm:max-md:grid-cols-2 lg:grid-cols-2">
              <div className="relative">
                <select value={eventName} onChange={(e) => setEventName(e.target.value)} aria-label="Select Event" className={`${fieldClass} cursor-pointer appearance-none pr-10 ${eventName ? '' : 'text-[#a8a2b4]'}`}>
                  <option value="" disabled>
                    Select Event
                  </option>
                  <option value="All Events">All Events</option>
                  {events.map((ev) => (
                    <option key={ev.id} value={ev.title}>
                      {ev.title}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-[#8b84a0]" />
              </div>
              <div className="relative">
                <select value={people} onChange={(e) => setPeople(e.target.value)} aria-label="No. of People" className={`${fieldClass} cursor-pointer appearance-none pr-10 ${people ? '' : 'text-[#a8a2b4]'}`}>
                  <option value="" disabled>
                    No. of People
                  </option>
                  {['1', '2', '3', '4', '5', '6', '7', '8+'].map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-[#8b84a0]" />
              </div>
            </div>

            {error && <p className="font-ui -mb-1 text-center text-xs font-medium text-[#b53d35]">{error}</p>}

            <button
              type="submit"
              className="font-ui flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1f7a43] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(31,122,67,0.3)] transition hover:bg-[#186437] active:scale-[0.99]"
            >
              <Phone className="h-4 w-4" />
              {rsvp.buttonLabel}
            </button>
          </form>

          <LotusDivider className="pointer-events-none absolute bottom-[3%] left-1/2 z-10 w-[min(62%,23.75rem)] -translate-x-1/2" />
        </div>
      </motion.div>
      </div>
    </section>
  );
}
