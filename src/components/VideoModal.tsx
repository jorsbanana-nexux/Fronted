import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Play, Volume2, Shield } from 'lucide-react';

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/90 backdrop-blur-2xl"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.92 }}
          className="relative w-full max-w-4xl bg-black border border-white/20 rounded-2xl overflow-hidden shadow-[0_0_80px_rgba(0,0,0,0.9)] z-10 flex flex-col"
        >
          {/* Header */}
          <div className="p-4 border-b border-white/10 flex items-center justify-between bg-stone-950/80">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
              <span className="text-xs font-mono uppercase tracking-widest text-white">
                NEXUX // SHOWREEL 2026 ARCHITECTURE
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-stone-300 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Video Player */}
          <div className="relative aspect-video w-full bg-stone-950 flex items-center justify-center overflow-hidden">
            <video
              autoPlay
              controls
              loop
              playsInline
              className="w-full h-full object-cover"
              poster="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop"
            >
              <source
                src="https://assets.mixkit.co/videos/preview/mixkit-stars-in-space-1610-large.mp4"
                type="video/mp4"
              />
            </video>
          </div>

          {/* Footer details */}
          <div className="p-4 bg-stone-950 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-stone-400">
            <div className="flex items-center gap-4">
              <span>Resolution: 4K 60FPS</span>
              <span>Audio: Lossless Multi-Track</span>
            </div>
            <div className="text-cyan-400">
              Autonomous AI Slicing Engine
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
