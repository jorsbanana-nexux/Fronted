import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, Video, ArrowRight, Cpu } from 'lucide-react';
import { sound } from '../utils/soundEffects';

interface TryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TryModal: React.FC<TryModalProps> = ({ isOpen, onClose }) => {
  const [url, setUrl] = useState('');
  const [clipCount, setClipCount] = useState(5);

  const launch = (event: React.FormEvent) => {
    event.preventDefault();
    const source = url.trim();
    if (!source) return;
    sessionStorage.setItem('nexux.pendingUrl', source);
    sessionStorage.setItem('nexux.pendingClipCount', String(clipCount));
    sound.playClick();
    onClose();
    window.location.hash = 'workspace-console';
    requestAnimationFrame(() => document.getElementById('workspace-console')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-black/85 backdrop-blur-xl" />
        <motion.div initial={{ opacity: 0, scale: 0.95, y: 15 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 15 }} className="relative w-full max-w-xl bg-stone-950 border border-white/15 rounded-2xl p-6 sm:p-8 shadow-[0_25px_80px_rgba(0,0,0,0.9)] z-10">
          <button onClick={onClose} className="absolute top-5 right-5 p-2 rounded-lg bg-white/5 hover:bg-white/10 text-stone-400 hover:text-white"><X className="w-5 h-5" /></button>
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-950 border border-cyan-500/40 flex items-center justify-center text-cyan-400"><Cpu className="w-5 h-5" /></div>
              <div><h3 className="text-xl font-display font-bold text-white">Launch NexuX Cockpit</h3><p className="text-xs text-stone-400 font-mono">REAL BACKEND • REAL JOB • REAL RENDER</p></div>
            </div>
            <form onSubmit={launch} className="space-y-5">
              <div className="space-y-2"><label className="text-xs font-mono text-stone-300 uppercase tracking-wider block">YouTube source</label><input type="url" required value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://youtube.com/watch?v=..." className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white placeholder-stone-600 focus:outline-none focus:border-cyan-400 font-mono" /></div>
              <div className="grid grid-cols-2 gap-4">
                <label className="space-y-2"><span className="text-xs font-mono text-stone-300 uppercase tracking-wider block">Target clips</span><select value={clipCount} onChange={(e) => setClipCount(Number(e.target.value))} className="w-full bg-black/60 border border-white/15 rounded-xl px-3 py-3 text-xs text-white font-mono"><option value={3}>3 clips</option><option value={5}>5 clips</option><option value={8}>8 clips</option><option value={10}>10 clips</option></select></label>
                <div className="space-y-2"><span className="text-xs font-mono text-stone-300 uppercase tracking-wider block">Output</span><div className="px-3 py-3 bg-black/60 border border-white/15 rounded-xl text-xs font-mono text-cyan-300 flex items-center gap-2"><Video className="w-3.5 h-3.5" />9:16 vertical</div></div>
              </div>
              <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-xs text-stone-300 font-mono flex items-center gap-2"><Sparkles className="w-3.5 h-3.5 text-cyan-400" />The form only prepares the job; NexuX does the actual processing in the Cockpit.</div>
              <button type="submit" className="w-full py-4 rounded-xl bg-white text-black font-mono font-bold uppercase tracking-widest text-xs hover:bg-stone-200 transition-all flex items-center justify-center gap-2"><span>Open Cockpit</span><ArrowRight className="w-4 h-4" /></button>
            </form>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
