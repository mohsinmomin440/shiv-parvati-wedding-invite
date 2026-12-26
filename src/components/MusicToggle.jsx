import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

/**
 * Floating top-right ambient flute/tanpura music toggle matching the video's "Unmute" button.
 * Uses pure Web Audio API to play a gentle, serene meditative Raag Yaman / Kailash tanpura drone
 * with soft harmonic chimes so there are zero missing external audio files.
 * Users can optionally replace this with their own MP3 URL in audioUrl.
 */
export default function MusicToggle({ audioUrl = null, startWhen = false }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const ctxRef = useRef(null);
  const gainRef = useRef(null);
  const chimeTimerRef = useRef(null);
  const audioElRef = useRef(null);

  useEffect(() => {
    return () => {
      if (chimeTimerRef.current) clearInterval(chimeTimerRef.current);
      if (ctxRef.current) ctxRef.current.close().catch(() => {});
      if (audioElRef.current) {
        audioElRef.current.pause();
      }
    };
  }, []);

  const startSynthAmbience = () => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    if (!ctxRef.current) {
      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, ctx.currentTime);

      // Gentle low-pass filter so sound is warm, velvety, and meditative
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(620, ctx.currentTime);

      filter.connect(master);
      master.connect(ctx.destination);

      // Tanpura drone frequencies (Sa - Pa - Sa, warm D3 / A3 / D4)
      const freqs = [146.83, 220.0, 293.66];
      freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = idx === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(f, ctx.currentTime);
        g.gain.setValueAtTime(idx === 0 ? 0.08 : 0.025, ctx.currentTime);
        osc.connect(g);
        g.connect(filter);
        osc.start();
      });

      // Soft occasional temple chime / bansuri-like harmonic notes
      const melody = [440, 493.88, 554.37, 587.33, 659.25, 739.99];
      let step = 0;
      chimeTimerRef.current = setInterval(() => {
        if (!ctxRef.current || ctxRef.current.state !== 'running') return;
        const now = ctxRef.current.currentTime;
        const noteOsc = ctxRef.current.createOscillator();
        const noteGain = ctxRef.current.createGain();
        noteOsc.type = 'sine';
        noteOsc.frequency.setValueAtTime(melody[step % melody.length], now);
        step += 1 + (Math.random() > 0.5 ? 1 : 0);

        noteGain.gain.setValueAtTime(0.0001, now);
        noteGain.gain.exponentialRampToValueAtTime(0.035, now + 0.35);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 3.2);

        noteOsc.connect(noteGain);
        noteGain.connect(master);
        noteOsc.start(now);
        noteOsc.stop(now + 3.4);
      }, 3600);

      ctxRef.current = ctx;
      gainRef.current = master;
    }

    const ctx = ctxRef.current;
    ctx.resume().then(() => {
      gainRef.current.gain.cancelScheduledValues(ctx.currentTime);
      gainRef.current.gain.exponentialRampToValueAtTime(0.55, ctx.currentTime + 1.2);
    });
  };

  const stopSynthAmbience = () => {
    const ctx = ctxRef.current;
    if (!ctx || !gainRef.current) return;
    gainRef.current.gain.cancelScheduledValues(ctx.currentTime);
    gainRef.current.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.6);
    setTimeout(() => {
      ctx.suspend().catch(() => {});
    }, 650);
  };

  // Start the music right after the guest taps "Tap to Enter"
  const startedRef = useRef(false);
  useEffect(() => {
    if (startWhen && !startedRef.current) {
      startedRef.current = true;
      handleToggle();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [startWhen]);

  const handleToggle = () => {
    if (audioUrl) {
      if (!audioElRef.current) {
        audioElRef.current = new Audio(audioUrl);
        audioElRef.current.loop = true;
      }
      if (isPlaying) {
        audioElRef.current.pause();
        setIsPlaying(false);
      } else {
        audioElRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
      }
      return;
    }

    if (isPlaying) {
      stopSynthAmbience();
      setIsPlaying(false);
    } else {
      startSynthAmbience();
      setIsPlaying(true);
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={isPlaying ? 'Mute ambient music' : 'Unmute ambient music'}
      className="fixed right-4 bottom-4 z-50 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/70 bg-[#2a2f7c]/70 text-white shadow-lg backdrop-blur-md transition-all duration-300 hover:bg-[#2a2f7c]/90 sm:right-6 sm:bottom-6"
    >
      {isPlaying ? <Volume2 className="h-5 w-5 text-[#f7dc96]" /> : <VolumeX className="h-5 w-5" />}
    </button>
  );
}
