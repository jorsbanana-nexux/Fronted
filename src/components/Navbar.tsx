import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowUpRight, Cpu } from 'lucide-react';
import { sound } from '../utils/soundEffects';

interface NavbarProps {
  onOpenTryModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenTryModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 20);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        id="navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          isScrolled
            ? 'bg-black/85 border-b border-white/10 py-3.5 backdrop-blur-md'
            : 'bg-transparent py-5 sm:py-6 border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 flex items-center justify-between">
          {/* Minimalist Logo with Japanese brand typography */}
          <a
            href="#"
            id="nav-logo"
            onMouseEnter={() => sound.playHover()}
            onClick={() => sound.playClick()}
            className="group flex items-center gap-3 active:scale-98 transition-transform"
            data-cursor-text="NEXUX"
          >
            <div className="w-7 h-7 rounded-md bg-white text-black flex items-center justify-center font-black text-sm group-hover:bg-cyan-400 transition-colors">
              <Cpu className="w-4 h-4 text-black" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-display tracking-[0.25em] font-extrabold text-lg text-white">
                NEXU<span className="text-cyan-400">X</span>
              </span>
              <span className="font-jp text-[10px] font-medium tracking-widest text-stone-400">
                ネクサス
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links - SpaceX clean style */}
          <nav className="hidden md:flex items-center gap-9 text-xs uppercase tracking-[0.2em] font-mono text-stone-400">
            <a
              href="#workspace-console"
              onMouseEnter={() => sound.playHover()}
              onClick={() => sound.playClick()}
              className="hover:text-white transition-colors py-1"
            >
              Cockpit
            </a>
            <a
              href="#engine"
              onMouseEnter={() => sound.playHover()}
              onClick={() => sound.playClick()}
              className="hover:text-white transition-colors py-1"
            >
              Engine
            </a>
            <a
              href="#capabilities"
              onMouseEnter={() => sound.playHover()}
              onClick={() => sound.playClick()}
              className="hover:text-white transition-colors py-1"
            >
              Architecture
            </a>
          </nav>

          {/* Right Action: Launch Studio */}
          <div className="hidden sm:flex items-center gap-4">
            <button
              id="try-now-btn"
              onClick={() => {
                sound.playClick();
                if (onOpenTryModal) onOpenTryModal();
              }}
              onMouseEnter={() => sound.playHover()}
              data-cursor-text="LAUNCH"
              className="px-5 py-2 rounded-full border border-white/20 hover:border-white/60 bg-white/5 hover:bg-white/10 text-white font-mono text-xs font-semibold uppercase tracking-[0.2em] flex items-center gap-2 transition-all active:scale-95"
            >
              <span>Launch Studio</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-stone-400" />
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            id="mobile-menu-toggle"
            onClick={() => {
              sound.playClick();
              setMobileMenuOpen(!mobileMenuOpen);
            }}
            className="md:hidden p-2 text-stone-400 hover:text-white focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-black/95 pt-24 px-6 md:hidden flex flex-col justify-between pb-10"
          >
            <div className="space-y-4 text-center">
              <a
                href="#workspace-console"
                onClick={() => {
                  sound.playClick();
                  setMobileMenuOpen(false);
                }}
                className="block text-base uppercase tracking-widest font-mono text-stone-300 hover:text-white py-3 border-b border-white/10"
              >
                AI Cockpit
              </a>
              <a
                href="#engine"
                onClick={() => {
                  sound.playClick();
                  setMobileMenuOpen(false);
                }}
                className="block text-base uppercase tracking-widest font-mono text-stone-300 hover:text-white py-3 border-b border-white/10"
              >
                Engine
              </a>
              <a
                href="#capabilities"
                onClick={() => {
                  sound.playClick();
                  setMobileMenuOpen(false);
                }}
                className="block text-base uppercase tracking-widest font-mono text-stone-300 hover:text-white py-3 border-b border-white/10"
              >
                Architecture
              </a>
            </div>

            <div className="w-full">
              <button
                onClick={() => {
                  sound.playClick();
                  setMobileMenuOpen(false);
                  if (onOpenTryModal) onOpenTryModal();
                }}
                className="w-full py-3.5 rounded-full bg-white text-black font-mono font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2"
              >
                Launch Studio (スタジオ起動)
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
