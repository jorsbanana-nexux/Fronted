import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  UploadCloud, 
  Sparkles, 
  Link as LinkIcon, 
  Scissors, 
  ArrowRight, 
  FileVideo, 
  X, 
  Clock, 
  Terminal 
} from 'lucide-react';
import { ProcessingLoadingState } from './ProcessingLoadingState';
import { ResultsMosaicGrid } from './ResultsMosaicGrid';
import { GeneratedClip } from './VideoResultCard';
import { sound } from '../utils/soundEffects';

interface SpaceshipConsoleProps {
  onProcessComplete?: (data: any) => void;
}

const SAMPLE_GENERATED_CLIPS: GeneratedClip[] = [
  {
    id: 'clip-1',
    title: 'The Multi-Planetary Breakthrough Explained',
    hookCategory: '🔥 High-Retention Hook',
    duration: '0:42',
    viralScore: 98,
    timestampRange: '14:20 - 15:02',
    subtitleSnippet: 'NEVER TRADE YOUR TIME FOR MONEY, BUILD A SCALABLE SYSTEM!',
    aspectRatio: '9:16',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-man-holding-a-smartphone-with-a-green-screen-41527-large.mp4',
    tags: ['SpaceX', 'Engineering', 'Shorts', 'Viral'],
  },
  {
    id: 'clip-2',
    title: 'Why Classical Computing Hits a Hard Wall',
    hookCategory: '⚡ Pattern Interrupt',
    duration: '0:35',
    viralScore: 94,
    timestampRange: '28:10 - 28:45',
    subtitleSnippet: '90% OF STARTUPS FAIL NOT BECAUSE OF PRODUCT, BUT DISTRIBUTION!',
    aspectRatio: '9:16',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-young-woman-talking-on-video-call-with-a-laptop-42995-large.mp4',
    tags: ['Quantum', 'Silicon', 'Reels', 'Tech'],
  },
  {
    id: 'clip-3',
    title: 'Autonomous AI Content Engine 2026',
    hookCategory: '💡 Golden Insight',
    duration: '0:58',
    viralScore: 96,
    timestampRange: '45:30 - 46:28',
    subtitleSnippet: 'IF YOU STILL MANUALLY CUT VIDEO FOR 10 HOURS, YOU ARE FALLING BEHIND!',
    aspectRatio: '9:16',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-hands-of-a-man-working-on-a-computer-keyboard-41399-large.mp4',
    tags: ['AI', 'NexuX', 'TikTok', 'Automation'],
  },
];

export const SpaceshipConsole: React.FC<SpaceshipConsoleProps> = () => {
  const [stage, setStage] = useState<'input' | 'loading' | 'results'>('input');
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [inputUrl, setInputUrl] = useState('');
  
  // Customization controls
  const [targetDuration, setTargetDuration] = useState<'auto' | '<30s' | '30-60s' | '60-90s'>('auto');
  const [captionTheme, setCaptionTheme] = useState<'cyber' | 'minimal' | 'bold-yellow'>('cyber');
  const [autoReframe, setAutoReframe] = useState(true);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedPreviewClip, setSelectedPreviewClip] = useState<GeneratedClip | null>(null);

  const handleStartGeneration = () => {
    sound.playClick();
    sound.playSwoosh();
    setStage('loading');
  };

  const handleLoadingComplete = () => {
    setStage('results');
  };

  const handleResetToInput = () => {
    sound.playClick();
    setStage('input');
    setUploadedFile(null);
    setInputUrl('');
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      sound.playClick();
      setUploadedFile(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      sound.playClick();
      setUploadedFile(e.target.files[0]);
    }
  };

  return (
    <section 
      id="workspace-console" 
      className="relative py-24 px-6 sm:px-10 max-w-6xl mx-auto z-10 select-none"
    >
      <div className="space-y-12">
        {/* Section Header with Japanese Subtitle */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-stone-400 font-mono text-[11px] uppercase tracking-widest">
            <Terminal className="w-3.5 h-3.5 text-cyan-400" />
            <span>AI Cockpit // コックピット</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
            Ingest & Repurpose
          </h2>

          <p className="text-stone-400 text-sm sm:text-base leading-relaxed">
            Feed any long video or URL. NexuX extracts high-virality short clips with auto reframing and animated captions.
          </p>
        </div>

        {/* Clean, Minimalist Spaceship Frame */}
        <div className="relative rounded-2xl bg-stone-950 border border-white/10 p-6 sm:p-10 shadow-2xl spacex-glow-border">
          {/* Header Status Bar */}
          <div className="flex items-center justify-between pb-6 mb-8 border-b border-white/10 text-xs font-mono text-stone-400">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
              <span className="text-stone-300 font-semibold tracking-wider">
                STAGE: {stage.toUpperCase()}
              </span>
            </div>
            <div className="text-[11px] text-stone-500 font-mono">
              ENGINE: V2.4 NEURAL CROP
            </div>
          </div>

          {/* DYNAMIC STAGES */}
          <AnimatePresence mode="wait">
            {/* STAGE 1: INPUT STATE */}
            {stage === 'input' && (
              <motion.div
                key="input-stage"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="space-y-8"
              >
                {/* Drag & Drop Area */}
                <div
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onClick={() => {
                    sound.playClick();
                    fileInputRef.current?.click();
                  }}
                  onMouseEnter={() => sound.playHover()}
                  data-cursor-text="UPLOAD"
                  className={`relative group rounded-xl border border-dashed p-8 sm:p-14 text-center transition-all cursor-pointer ${
                    isDragOver
                      ? 'border-cyan-400 bg-cyan-950/20'
                      : uploadedFile
                      ? 'border-emerald-500/60 bg-emerald-950/10'
                      : 'border-white/20 bg-white/[0.02] hover:border-white/40 hover:bg-white/[0.04]'
                  }`}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="video/*"
                    onChange={handleFileSelect}
                    className="hidden"
                  />

                  {uploadedFile ? (
                    <div className="space-y-4">
                      <div className="w-14 h-14 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mx-auto text-emerald-400">
                        <FileVideo className="w-7 h-7" />
                      </div>
                      <div>
                        <h4 className="text-base font-bold text-white font-mono break-all">
                          {uploadedFile.name}
                        </h4>
                        <p className="text-xs text-emerald-400 font-mono mt-1">
                          File Ready • {(uploadedFile.size / (1024 * 1024)).toFixed(2)} MB
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          sound.playClick();
                          setUploadedFile(null);
                        }}
                        className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-stone-300 text-xs font-mono transition-colors"
                      >
                        <X className="w-3.5 h-3.5" /> Ganti File
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="w-14 h-14 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto text-stone-300 group-hover:text-white transition-colors">
                        <UploadCloud className="w-7 h-7" />
                      </div>

                      <div className="space-y-1">
                        <h3 className="text-lg font-bold font-display text-white">
                          Drag & Drop Raw Video File
                        </h3>
                        <p className="text-xs text-stone-400">
                          MP4, MOV, MKV, WebM up to 4K resolution
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* URL Direct Ingest */}
                <div className="space-y-4">
                  <div className="flex items-center gap-4 text-xs font-mono uppercase text-stone-500">
                    <span className="h-[1px] bg-white/10 flex-1"></span>
                    <span>Or Paste Video Link (YouTube / Podcast)</span>
                    <span className="h-[1px] bg-white/10 flex-1"></span>
                  </div>

                  <div className="flex items-center gap-3 p-3.5 rounded-xl bg-black border border-white/15 focus-within:border-cyan-400 transition-colors">
                    <LinkIcon className="w-4 h-4 text-stone-500 shrink-0" />
                    <input
                      type="text"
                      value={inputUrl}
                      onChange={(e) => setInputUrl(e.target.value)}
                      placeholder="https://www.youtube.com/watch?v=spacex-starship-orbital-launch"
                      className="w-full bg-transparent text-xs sm:text-sm font-mono text-white placeholder-stone-600 focus:outline-none"
                    />
                    {inputUrl && (
                      <button
                        onClick={() => {
                          sound.playClick();
                          setInputUrl('');
                        }}
                        className="p-1 text-stone-500 hover:text-white"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Minimal Parameters Controls */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-3.5 rounded-xl bg-black/50 border border-white/10 space-y-1">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-stone-400 flex items-center gap-1.5">
                      <Clock className="w-3 h-3 text-cyan-400" /> Target Duration
                    </span>
                    <select
                      value={targetDuration}
                      onChange={(e: any) => {
                        sound.playClick();
                        setTargetDuration(e.target.value);
                      }}
                      className="w-full bg-transparent text-xs font-mono text-white focus:outline-none cursor-pointer"
                    >
                      <option value="auto" className="bg-stone-900 text-white">Auto Hook Duration</option>
                      <option value="<30s" className="bg-stone-900 text-white">&lt; 30s (Fast Hook)</option>
                      <option value="30-60s" className="bg-stone-900 text-white">30s - 60s (TikTok/Shorts)</option>
                      <option value="60-90s" className="bg-stone-900 text-white">60s - 90s (Key Insight)</option>
                    </select>
                  </div>

                  <div className="p-3.5 rounded-xl bg-black/50 border border-white/10 space-y-1">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-stone-400 flex items-center gap-1.5">
                      <Sparkles className="w-3 h-3 text-yellow-400" /> Captions Style
                    </span>
                    <select
                      value={captionTheme}
                      onChange={(e: any) => {
                        sound.playClick();
                        setCaptionTheme(e.target.value);
                      }}
                      className="w-full bg-transparent text-xs font-mono text-white focus:outline-none cursor-pointer"
                    >
                      <option value="cyber" className="bg-stone-900 text-white">Cyber Kinetic</option>
                      <option value="bold-yellow" className="bg-stone-900 text-white">Neon Punch</option>
                      <option value="minimal" className="bg-stone-900 text-white">Clean Minimal</option>
                    </select>
                  </div>

                  <div 
                    onClick={() => {
                      sound.playClick();
                      setAutoReframe(!autoReframe);
                    }}
                    className="p-3.5 rounded-xl bg-black/50 border border-white/10 flex items-center justify-between cursor-pointer hover:border-white/20 transition-colors"
                  >
                    <div className="space-y-0.5">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-stone-400 flex items-center gap-1.5">
                        <Scissors className="w-3 h-3 text-purple-400" /> 9:16 Auto Reframe
                      </span>
                      <p className="text-xs font-mono text-white">Speaker Face Tracking</p>
                    </div>
                    <div className={`w-8 h-4 rounded-full transition-colors relative ${autoReframe ? 'bg-cyan-500' : 'bg-stone-700'}`}>
                      <div className={`w-3 h-3 rounded-full bg-white absolute top-0.5 transition-transform ${autoReframe ? 'left-4.5' : 'left-0.5'}`} />
                    </div>
                  </div>
                </div>

                {/* Primary Launch Action Button */}
                <div>
                  <button
                    id="generate-nexux-btn"
                    onClick={handleStartGeneration}
                    onMouseEnter={() => sound.playHover()}
                    data-cursor-text="GENERATE"
                    className="w-full py-4 rounded-xl font-mono text-xs uppercase tracking-[0.2em] font-bold text-black bg-white hover:bg-stone-200 transition-all flex items-center justify-center gap-2 active:scale-98 shadow-[0_0_25px_rgba(255,255,255,0.3)]"
                  >
                    <Sparkles className="w-4 h-4 text-black" />
                    <span>Generate With NexuX (生成開始)</span>
                    <ArrowRight className="w-4 h-4 text-black" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STAGE 2: LOADING STATE */}
            {stage === 'loading' && (
              <ProcessingLoadingState
                key="loading-stage"
                onComplete={handleLoadingComplete}
              />
            )}

            {/* STAGE 3: RESULTS MOSAIC GRID */}
            {stage === 'results' && (
              <ResultsMosaicGrid
                key="results-stage"
                clips={SAMPLE_GENERATED_CLIPS}
                onReset={handleResetToInput}
                onPreviewClip={(clip) => {
                  sound.playClick();
                  setSelectedPreviewClip(clip);
                }}
              />
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Video Modal Preview */}
      <AnimatePresence>
        {selectedPreviewClip && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-sm bg-stone-900 border border-white/20 rounded-2xl p-5 shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full bg-cyan-400/20 text-cyan-300 font-mono text-xs">
                  {selectedPreviewClip.aspectRatio} 4K Preview
                </span>
                <button
                  onClick={() => {
                    sound.playClick();
                    setSelectedPreviewClip(null);
                  }}
                  className="p-1 rounded-full text-stone-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative aspect-[9/16] w-full rounded-xl overflow-hidden bg-black border border-white/10">
                <video
                  src={selectedPreviewClip.videoUrl}
                  controls
                  autoPlay
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-1">
                <h4 className="font-bold text-white font-display text-sm">
                  {selectedPreviewClip.title}
                </h4>
                <p className="text-xs text-yellow-300 font-mono bg-yellow-950/20 p-2 rounded border border-yellow-500/20">
                  Hook: "{selectedPreviewClip.subtitleSnippet}"
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
