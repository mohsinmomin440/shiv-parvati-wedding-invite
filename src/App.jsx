import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import MusicToggle from './components/MusicToggle';
import { FallingPetals } from './components/AmbientEffects';
import EntryGate from './components/EntryGate';
import HeroSequence from './components/HeroSequence';
import InvocationSection from './components/InvocationSection';
import EventsSection from './components/EventsSection';
import ShivlingWaterfallSection from './components/ShivlingWaterfallSection';
import CoupleSection from './components/CoupleSection';
import HandsSection from './components/HandsSection';
import GallerySection from './components/GallerySection';
import { CloudSeam, ScrollProgress } from './components/Motion';
import { startSmoothScroll } from './lib/smooth';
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
    const stop = entered ? startSmoothScroll() : null;
    return () => {
      stop?.();
      el.style.overflow = '';
    };
  }, [entered]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full overflow-x-clip bg-[#28307a]">
        <EntryGate onEnter={() => setEntered(true)} />
        <ScrollProgress />
        {entered && <MusicToggle startWhen={entered} />}
        {entered && <FallingPetals count={6} />}

        <main>
          <HeroSequence entered={entered} />
          <CloudSeam />
          <InvocationSection />
          <CloudSeam />
          <EventsSection onSelectVenue={setActiveVenueId} />
          <CloudSeam />
          <ShivlingWaterfallSection />
          <CoupleSection />
          <HandsSection />
          <GallerySection />
          <CountdownSection />
          <VenueMapSection activeVenueId={activeVenueId} onSelectVenue={setActiveVenueId} />
          <RsvpSection />
          <CloudSeam />
          <ClosingFooter />
        </main>
      </div>
    </MotionConfig>
  );
}
