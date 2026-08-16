import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, Video, ArrowRight, CheckCircle2, UploadCloud, Cpu } from 'lucide-react';

interface TryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TryModal: React.FC<TryModalProps> = ({ isOpen, onClose }) => {
  const [stage, setStage] = useState<'input' | 'analyzing' | 'done'>('input');
  const [url, setUrl] = useState('');
  const [clipCount, setClipCount] = useState(5);

  const handleStartAnalysis = (e: React.FormEvent) => {
    e.preventDefault();
    setStage('analyzing');
    setTimeout(() => {
      setStage('done');
    }, 2000);
  };

  const handleReset = () => {
    setStage('input');
    setUrl('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/85 backdrop-blur-xl"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="relative w-full max-w-xl bg-stone-950 border border-white/15 rounded-2xl p-6 sm:p-8 shadow-[0_25px_80px_rgba(0,0,0,0.9)] overflow-hidden z-10"
        >
          {/* Ambient Glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-lg bg-white/5 hover:bg-white/10 text-stone-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {stage === 'input' && (
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-950 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-display font-bold text-white">
                    Launch NexuX Repurposer
                  </h3>
                  <p className="text-xs text-stone-400 font-mono">
                    AUTONOMOUS WORKFLOW INITIALIZER
                  </p>
                </div>
              </div>

              <form onSubmit={handleStartAnalysis} className="space-y-5">
                <div className="space-y-2">
                  <label className="text-xs font-mono text-stone-300 uppercase tracking-wider block">
                    Source Video URL (YouTube, Vimeo, Google Drive, Loom)
                  </label>
                  <input
                    type="url"
                    required
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="https://youtube.com/watch?v=..."
                    className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white placeholder-stone-600 focus:outline-none focus:border-cyan-400 transition-colors font-mono"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-stone-300 uppercase tracking-wider block">
                      Target Clips
                    </label>
                    <select
                      value={clipCount}
                      onChange={(e) => setClipCount(Number(e.target.value))}
                      className="w-full bg-black/60 border border-white/15 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-400 font-mono"
                    >
                      <option value={3}>3 Viral Clips (Top Hooks)</option>
                      <option value={5}>5 Viral Clips (Standard)</option>
                      <option value={10}>10 Viral Clips (Deep Slicing)</option>
                      <option value={20}>20+ Clips (Bulk Engine)</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-mono text-stone-300 uppercase tracking-wider block">
                      Aspect Output
                    </label>
                    <div className="px-3 py-2.5 bg-black/60 border border-white/15 rounded-xl text-xs font-mono text-cyan-300 flex items-center gap-2">
                      <Video className="w-3.5 h-3.5" />
                      <span>9:16 Vertical Smart Crop</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between text-xs text-stone-300">
                  <span className="font-mono flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                    AI Auto-Hook & Kinetic Captions
                  </span>
                  <span className="text-emerald-400 font-mono font-bold">Enabled</span>
                </div>

                <button
                  type="submit"
                  data-cursor-text="GO"
                  className="w-full py-4 rounded-xl bg-white text-black font-mono font-bold uppercase tracking-widest text-xs hover:bg-stone-200 transition-all flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(255,255,255,0.4)]"
                >
                  <span>Start Autonomous Slicing</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          )}

          {stage === 'analyzing' && (
            <div className="py-12 text-center space-y-6">
              <div className="relative w-20 h-20 mx-auto">
                <div className="absolute inset-0 rounded-full border-2 border-cyan-400/20 border-t-cyan-400 animate-spin" />
                <div className="absolute inset-2 rounded-full border-2 border-white/20 border-b-white animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-cyan-400 animate-pulse" />
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-lg font-display font-bold text-white">
                  Neural Engine Ingesting Stream...
                </h4>
                <p className="text-xs font-mono text-stone-400 max-w-sm mx-auto">
                  Extracting speaker audio channels • Detecting retention cliff-hangers • Slicing viral key moments
                </p>
              </div>

              <div className="w-full bg-white/10 rounded-full h-1.5 overflow-hidden">
                <div className="bg-gradient-to-r from-cyan-400 to-blue-500 h-full w-3/4 animate-pulse" />
              </div>
            </div>
          )}

          {stage === 'done' && (
            <div className="py-6 text-center space-y-6">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/50 flex items-center justify-center mx-auto text-emerald-400 shadow-[0_0_30px_rgba(16,185,129,0.3)]">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <h4 className="text-2xl font-display font-bold text-white">
                  {clipCount} Viral Clips Ready!
                </h4>
                <p className="text-xs font-mono text-stone-400 max-w-sm mx-auto">
                  High-converting clips generated with dynamic captions and 9:16 speaker-centered reframing.
                </p>
              </div>

              <button
                onClick={handleReset}
                className="w-full py-4 rounded-xl bg-cyan-400 text-black font-mono font-bold uppercase tracking-widest text-xs hover:bg-cyan-300 transition-all flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(6,182,212,0.5)]"
              >
                <span>Open in Studio Editor</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
