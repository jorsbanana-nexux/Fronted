/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SpaceshipConsole } from './components/SpaceshipConsole';
import { RepurposeDemo } from './components/RepurposeDemo';
import { ShowcaseSection } from './components/ShowcaseSection';
import { TryModal } from './components/TryModal';
import { VideoModal } from './components/VideoModal';
import { Cpu, ArrowUpRight } from 'lucide-react';
import { sound } from './utils/soundEffects';

export default function App() {
  const [isTryModalOpen, setIsTryModalOpen] = useState(false);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-black text-white selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* 1. Custom Glowing Cursor with Trailing & Magnetic Effect (Disabled on touch devices) */}
      <CustomCursor />

      {/* 2. Transparent Minimalist Navbar */}
      <Navbar onOpenTryModal={() => setIsTryModalOpen(true)} />

      {/* 3. Hero Section (SpaceX Style Looping Video Background, NexuX Branding, Japanese Tagline & Smooth Scroll) */}
      <HeroSection
        onOpenTryModal={() => setIsTryModalOpen(true)}
        onOpenDemoVideo={() => setIsVideoModalOpen(true)}
      />

      {/* 4. Spaceship Console: Drag & Drop Ingestion, Direct URL, Audio Waveform & 3-Column Mosaic Results */}
      <SpaceshipConsole />

      {/* 5. Minimalist Repurpose Engine Demo */}
      <RepurposeDemo />

      {/* 6. High-Performance Architecture Telemetry */}
      <ShowcaseSection />

      {/* 7. Minimalist SpaceX-Grade Footer */}
      <footer className="relative border-t border-white/10 bg-black py-12 px-6 sm:px-10 z-10 select-none">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-md bg-white text-black flex items-center justify-center font-black text-sm">
              <Cpu className="w-4 h-4 text-black" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-display tracking-[0.25em] font-extrabold text-base text-white">
                NEXU<span className="text-cyan-400">X</span>
              </span>
              <span className="font-jp text-[10px] font-medium tracking-widest text-stone-500">
                ネクサス
              </span>
            </div>
          </div>

          <div className="flex items-center gap-6 text-xs font-mono text-stone-400">
            <a 
              href="#hero" 
              onClick={() => sound.playClick()}
              className="hover:text-white transition-colors"
            >
              Overview
            </a>
            <a 
              href="#workspace-console" 
              onClick={() => sound.playClick()}
              className="hover:text-white transition-colors"
            >
              Cockpit
            </a>
            <a 
              href="#engine" 
              onClick={() => sound.playClick()}
              className="hover:text-white transition-colors"
            >
              Engine
            </a>
            <a 
              href="#capabilities" 
              onClick={() => sound.playClick()}
              className="hover:text-white transition-colors"
            >
              Architecture
            </a>
          </div>

          <div className="text-[11px] font-mono text-stone-500">
            © 2026 NEXUX • Autonomous AI Video Infrastructure
          </div>
        </div>
      </footer>

      {/* Interactive Modals */}
      <TryModal
        isOpen={isTryModalOpen}
        onClose={() => setIsTryModalOpen(false)}
      />

      <VideoModal
        isOpen={isVideoModalOpen}
        onClose={() => setIsVideoModalOpen(false)}
      />
    </div>
  );
}
