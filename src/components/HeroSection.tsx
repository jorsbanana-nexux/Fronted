import React from 'react';
import { motion } from 'motion/react';
import { Play, ArrowRight, ChevronDown, Sparkles } from 'lucide-react';
import { sound } from '../utils/soundEffects';

interface HeroSectionProps {
  onOpenTryModal?: () => void;
  onOpenDemoVideo?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ 
  onOpenTryModal, 
  onOpenDemoVideo 
}) => {
  const scrollToConsole = () => {
    sound.playClick();
    const target = document.getElementById('workspace-console') || document.getElementById('engine');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="hero" 
      className="relative min-h-screen w-full flex flex-col justify-between items-center overflow-hidden pt-32 pb-12 select-none"
    >
      {/* 1. High-Performance Fullscreen Looping Space / Cosmic Video Background */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover scale-105 opacity-40 mix-blend-screen filter contrast-125 brightness-95 will-change-transform"
          poster="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop"
        >
          <source
            src="https://assets.mixkit.co/videos/preview/mixkit-stars-in-space-1610-large.mp4"
            type="video/mp4"
          />
        </video>

        {/* Soft, Dark Gradient Overlays for High Legibility & Cinematic SpaceX Depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/80 z-1" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.85)_100%)] z-1" />
        <div className="absolute inset-0 bg-tech-grid opacity-15 z-1" />
      </div>

      {/* 2. Top Japanese & Autonomous Identifier Badge */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 px-4 flex items-center gap-3"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-white/15 bg-black/40 text-[11px] font-mono tracking-widest text-stone-300">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
          <span className="text-white font-bold">NEXUX</span>
          <span className="text-stone-500 font-jp text-[10px]">自律型AI動画インテリジェンス</span>
        </div>
      </motion.div>

      {/* 3. Centered SpaceX-Grade Typography & Direct CTA */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center my-auto flex flex-col items-center">
        {/* Massive Bold Headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-4"
        >
          <span className="font-mono text-xs sm:text-sm uppercase tracking-[0.3em] text-cyan-400 font-semibold block">
            Autonomous Video Repurposing
          </span>

          <h1 
            id="brand-hero-title"
            className="font-display font-extrabold text-4xl sm:text-6xl md:text-8xl lg:text-[6.5rem] tracking-[-0.03em] text-white leading-[1.05] uppercase"
          >
            Turn Raw Streams <br className="hidden sm:inline" />
            <span className="text-stone-400">Into Viral Gold.</span>
          </h1>

          <p className="text-stone-300 text-sm sm:text-base md:text-lg font-normal leading-relaxed max-w-2xl mx-auto pt-2">
            NexuX analyzes audio waveforms, speaker facial telemetry, and viral hooks to automatically produce high-retention 9:16 vertical clips in seconds.
          </p>
        </motion.div>

        {/* Minimalist Action Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mt-10"
        >
          <button
            id="hero-start-ingest-btn"
            onClick={scrollToConsole}
            onMouseEnter={() => sound.playHover()}
            data-cursor-text="INGEST"
            className="px-8 py-4 rounded-full font-mono text-xs uppercase tracking-[0.2em] font-bold text-black bg-white hover:bg-stone-200 transition-all flex items-center gap-2.5 active:scale-95 shadow-[0_0_30px_rgba(255,255,255,0.3)]"
          >
            <Sparkles className="w-4 h-4 text-black" />
            <span>Open Ingest Console</span>
            <ArrowRight className="w-4 h-4 text-black" />
          </button>

          <button
            id="hero-watch-reel-btn"
            onClick={() => {
              sound.playClick();
              if (onOpenDemoVideo) onOpenDemoVideo();
            }}
            onMouseEnter={() => sound.playHover()}
            data-cursor-text="PREVIEW"
            className="px-7 py-4 rounded-full font-mono text-xs uppercase tracking-[0.2em] font-semibold text-stone-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/20 hover:border-white/40 transition-all flex items-center gap-2.5 active:scale-95"
          >
            <Play className="w-3.5 h-3.5 fill-current text-cyan-400" />
            <span>Watch Demo</span>
          </button>
        </motion.div>
      </div>

      {/* 4. Minimalist Smooth Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        onClick={scrollToConsole}
        onMouseEnter={() => sound.playHover()}
        data-cursor-text="SCROLL"
        className="relative z-10 flex flex-col items-center gap-2 cursor-pointer text-stone-500 hover:text-white transition-colors"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">
          Scroll to Cockpit
        </span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </motion.div>
    </section>
  );
};
