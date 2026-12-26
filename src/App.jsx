import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import MusicToggle from './components/MusicToggle';
import { FallingPetals } from './components/AmbientEffects';
import EntryGate from './components/EntryGate';
import HeroSequence from './components/HeroSequence';
import InvocationSection from './components/InvocationSection';
import EventsSection from './components/EventsSection';
import ShivlingWaterfallSection from './components/ShivlingWaterfallSection';
import CoupleAndGallerySection from './components/CoupleAndGallerySection';
import VenueMapSection from './components/VenueMapSection';
import RsvpSection from './components/RsvpSection';
import CountdownSection from './components/CountdownSection';
import ClosingFooter from './components/ClosingFooter';

export default function App() {
  const [activeVenueId, setActiveVenueId] = useState('wedding');
  const [entered, setEntered] = useState(false);

  // Lock scrolling until the guest taps "Tap to Enter"
  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
  }, []);
  useEffect(() => {
    const el = document.documentElement;
    el.style.overflow = entered ? '' : 'hidden';
    return () => {
      el.style.overflow = '';
    };
  }, [entered]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full overflow-x-clip bg-[#28307a]">
        <EntryGate onEnter={() => setEntered(true)} />
        {entered && <MusicToggle startWhen={entered} />}
        {entered && <FallingPetals count={6} />}

        <main>
          <HeroSequence entered={entered} />
          <InvocationSection />
          <EventsSection onSelectVenue={setActiveVenueId} />
          <ShivlingWaterfallSection />
          <CoupleAndGallerySection />
          <CountdownSection />
          <VenueMapSection activeVenueId={activeVenueId} onSelectVenue={setActiveVenueId} />
          <RsvpSection />
          <ClosingFooter />
        </main>
      </div>
    </MotionConfig>
  );
}
