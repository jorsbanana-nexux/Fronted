/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { CustomCursor } from './components/CustomCursor';
import { CosmicAtmosphere } from './components/CosmicAtmosphere';
import { Rocket4KVideoBackground, SPACE_4K_VARIANTS } from './components/Rocket4KVideoBackground';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { NexuXWorkspace } from './components/NexuXWorkspace';
import { SubtitleEngineStudio } from './components/SubtitleEngineStudio';
import { ShowcaseSection } from './components/ShowcaseSection';
import { TryModal } from './components/TryModal';
import { VideoModal } from './components/VideoModal';
import { MagneticElement } from './components/MagneticElement';
import { CosmicSpaceDock } from './components/CosmicSpaceDock';
import { CosmicThemeMode } from './components/AudioCosmicControls';
import { WarpSpeedTransition } from './components/WarpSpeedTransition';
import { Cpu } from 'lucide-react';
import { sound } from './utils/soundEffects';
import { initLenis, destroyLenis } from './utils/lenis';

export default function App() {
  const [isTryModalOpen, setIsTryModalOpen] = useState(false);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [cosmicTheme, setCosmicTheme] = useState<CosmicThemeMode>('nebula');
  const [spaceTrackIndex, setSpaceTrackIndex] = useState(0);
  const [isAutoCycle, setIsAutoCycle] = useState(true);
  const [warpActive, setWarpActive] = useState(false);
  const [warpLabel, setWarpLabel] = useState('WARP DRIVE ENGAGED');

  useEffect(() => {
    initLenis();
    return () => destroyLenis();
  }, []);

  useEffect(() => {
    if (!isAutoCycle) return;
    const timer = setInterval(() => {
      setSpaceTrackIndex((prev) => (prev + 1) % SPACE_4K_VARIANTS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isAutoCycle]);

  const triggerWarp = (label: string = 'LIGHTSPEED ENGAGED // 躍進モード') => {
    setWarpLabel(label);
    setWarpActive(true);
  };

  return (
    <div className="relative min-h-screen bg-transparent text-white selection:bg-cyan-500/30 selection:text-cyan-200">
      <Rocket4KVideoBackground
        opacity={cosmicTheme === 'deep-space' ? 0.7 : 0.85}
        currentIndex={spaceTrackIndex}
        onIndexChange={(idx) => setSpaceTrackIndex(idx)}
      />
      <CosmicAtmosphere theme={cosmicTheme} enableParticles={true} />
      <CustomCursor />

      <Navbar
        onOpenTryModal={() => {
          sound.playClick();
          setIsTryModalOpen(true);
        }}
      />

      <HeroSection
        onOpenTryModal={() => setIsTryModalOpen(true)}
        onOpenDemoVideo={() => setIsVideoModalOpen(true)}
      />

      <NexuXWorkspace />
      <SubtitleEngineStudio />
      <ShowcaseSection />

      <CosmicSpaceDock
        currentTrackIndex={spaceTrackIndex}
        onTrackSelect={(idx) => setSpaceTrackIndex(idx)}
        isAutoCycle={isAutoCycle}
        onToggleAutoCycle={() => setIsAutoCycle(!isAutoCycle)}
        currentTheme={cosmicTheme}
        onThemeChange={(newTheme) => setCosmicTheme(newTheme)}
        onTriggerWarp={(label) => triggerWarp(label)}
      />

      <WarpSpeedTransition
        isActive={warpActive}
        label={warpLabel}
        durationMs={1100}
        onComplete={() => setWarpActive(false)}
      />

      <footer className="relative border-t border-white/10 bg-black/80 backdrop-blur-xl py-12 px-6 sm:px-10 z-10 select-none">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <MagneticElement strength={0.25} radius={60}>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-white/10 border border-cyan-400/40 text-cyan-300 flex items-center justify-center font-black text-sm shadow-[0_0_15px_rgba(34,211,238,0.25)]">
                <Cpu className="w-4 h-4 text-cyan-300" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="font-display tracking-[0.25em] font-extrabold text-base text-white">NEXU<span className="text-cyan-400 text-glow-cyan">X</span></span>
                <span className="font-jp text-[10px] font-medium tracking-widest text-stone-500">ネクサス</span>
              </div>
            </div>
          </MagneticElement>

          <div className="flex items-center gap-6 text-xs font-mono text-stone-400">
            <MagneticElement strength={0.3} radius={50}><a href="#hero" onClick={() => sound.playClick()} className="hover:text-cyan-300 transition-colors py-1 block">Overview</a></MagneticElement>
            <MagneticElement strength={0.3} radius={50}><a href="#workspace-console" onClick={() => sound.playClick()} className="hover:text-cyan-300 transition-colors py-1 block">Cockpit</a></MagneticElement>
            <MagneticElement strength={0.3} radius={50}><a href="#subtitle-engine" onClick={() => sound.playClick()} className="hover:text-cyan-300 transition-colors py-1 block">Subtitles</a></MagneticElement>
            <MagneticElement strength={0.3} radius={50}><a href="#capabilities" onClick={() => sound.playClick()} className="hover:text-cyan-300 transition-colors py-1 block">Architecture</a></MagneticElement>
          </div>

          <div className="text-[11px] font-mono text-stone-500 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>© 2026 NEXUX • Autonomous AI Space Infrastructure</span>
          </div>
        </div>
      </footer>

      <TryModal isOpen={isTryModalOpen} onClose={() => setIsTryModalOpen(false)} />
      <VideoModal isOpen={isVideoModalOpen} onClose={() => setIsVideoModalOpen(false)} />
    </div>
  );
}
