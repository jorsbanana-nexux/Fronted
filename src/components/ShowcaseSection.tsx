import React from 'react';
import { 
  Bot, 
  Smartphone, 
  Zap, 
  Cpu
} from 'lucide-react';

export const ShowcaseSection: React.FC = () => {
  return (
    <section id="capabilities" className="relative py-24 px-6 sm:px-10 max-w-6xl mx-auto z-10 space-y-20">
      {/* 3 Core Autonomous Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-8 rounded-2xl bg-stone-950 border border-white/10 spacex-glow-border flex flex-col justify-between">
          <div>
            <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-cyan-400 mb-6">
              <Bot className="w-5 h-5" />
            </div>
            <div className="font-jp text-[10px] font-mono text-cyan-400 mb-1">フック自動検出</div>
            <h3 className="text-xl font-display font-bold text-white mb-3">
              Neural Hook Detection
            </h3>
            <p className="text-stone-400 text-xs sm:text-sm leading-relaxed">
              Proprietary retention algorithms analyze pitch cadence and emotional spikes to isolate the exact 30-second clips that capture maximum watch time.
            </p>
          </div>
        </div>

        <div className="p-8 rounded-2xl bg-stone-950 border border-white/10 spacex-glow-border flex flex-col justify-between">
          <div>
            <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-purple-400 mb-6">
              <Smartphone className="w-5 h-5" />
            </div>
            <div className="font-jp text-[10px] font-mono text-purple-400 mb-1">話者自動トラッキング</div>
            <h3 className="text-xl font-display font-bold text-white mb-3">
              Dynamic 9:16 Reframe
            </h3>
            <p className="text-stone-400 text-xs sm:text-sm leading-relaxed">
              Smart facial and voice tracking dynamically frames the speaker, switching between camera angles with studio-grade composition automatically.
            </p>
          </div>
        </div>

        <div className="p-8 rounded-2xl bg-stone-950 border border-white/10 spacex-glow-border flex flex-col justify-between">
          <div>
            <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-amber-400 mb-6">
              <Zap className="w-5 h-5" />
            </div>
            <div className="font-jp text-[10px] font-mono text-amber-400 mb-1">キネティック字幕生成</div>
            <h3 className="text-xl font-display font-bold text-white mb-3">
              Kinetic Subtitles
            </h3>
            <p className="text-stone-400 text-xs sm:text-sm leading-relaxed">
              Generates 99.4% accurate animated captions with keyword highlights, dynamic color pulses, and optimized emoji placement for maximum viral retention.
            </p>
          </div>
        </div>
      </div>

      {/* SpaceX Architecture Telemetry Benchmark */}
      <div className="p-8 sm:p-12 rounded-2xl bg-stone-950 border border-white/10 spacex-glow-border space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <span className="text-[11px] font-mono text-cyan-400 uppercase tracking-widest block mb-1">
              SYSTEM ARCHITECTURE // アーキテクチャ
            </span>
            <h3 className="text-2xl sm:text-4xl font-display font-bold text-white">
              Engineered for Massive Scale
            </h3>
          </div>
          <div className="text-xs font-mono text-stone-500">
            Node: GPU Cluster Alpha • SLA: 99.99% Realtime
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          <div className="space-y-1.5">
            <div className="text-3xl sm:text-4xl font-tech font-bold text-white">
              0.4s
            </div>
            <div className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-semibold">
              Latency Per Min
            </div>
            <p className="text-xs text-stone-400 leading-relaxed">
              Ultra-parallelized multi-GPU processing pipelines.
            </p>
          </div>

          <div className="space-y-1.5">
            <div className="text-3xl sm:text-4xl font-tech font-bold text-white">
              100%
            </div>
            <div className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-semibold">
              Auto Formatting
            </div>
            <p className="text-xs text-stone-400 leading-relaxed">
              Exports tailored for TikTok, Reels, Shorts, and X.
            </p>
          </div>

          <div className="space-y-1.5">
            <div className="text-3xl sm:text-4xl font-tech font-bold text-white">
              8K
            </div>
            <div className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-semibold">
              Lossless Render
            </div>
            <p className="text-xs text-stone-400 leading-relaxed">
              Crystal-clear color space with HDR-10 support.
            </p>
          </div>

          <div className="space-y-1.5">
            <div className="text-3xl sm:text-4xl font-tech font-bold text-white">
              4.8M+
            </div>
            <div className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-semibold">
              Views Generated
            </div>
            <p className="text-xs text-stone-400 leading-relaxed">
              Battle-tested on top podcasts and creator channels.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
