import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export const CustomCursor: React.FC = () => {
  const [isSupported, setIsSupported] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [hoverText, setHoverText] = useState<string | null>(null);

  // Direct Framer Motion values (Zero React re-renders on mouse movement for 120fps fluid response)
  const rawMouseX = useMotionValue(-100);
  const rawMouseY = useMotionValue(-100);

  // Smooth springs for outer trailing follower
  const springConfig = { damping: 28, stiffness: 450, mass: 0.2 };
  const smoothX = useSpring(rawMouseX, springConfig);
  const smoothY = useSpring(rawMouseY, springConfig);

  useEffect(() => {
    // Disable custom cursor on touch/mobile/tablet screens
    const isTouchDevice =
      'ontouchstart' in window ||
      navigator.maxTouchPoints > 0 ||
      window.matchMedia('(pointer: coarse)').matches;

    if (isTouchDevice) {
      setIsSupported(false);
      return;
    }

    setIsSupported(true);

    let lastTarget: HTMLElement | null = null;

    const handleMouseMove = (e: MouseEvent) => {
      rawMouseX.set(e.clientX);
      rawMouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (target && target !== lastTarget) {
        lastTarget = target;
        const interactiveEl = target.closest(
          'button, a, input, textarea, select, [role="button"], [data-cursor="pointer"], .cursor-pointer'
        );
        if (interactiveEl) {
          setIsHovered(true);
          const customText = interactiveEl.getAttribute('data-cursor-text');
          setHoverText(customText);
        } else {
          setIsHovered(false);
          setHoverText(null);
        }
      }
    };

    const handleMouseDown = () => setIsClicked(true);
    const handleMouseUp = () => setIsClicked(false);
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    window.addEventListener('mouseup', handleMouseUp, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isVisible, rawMouseX, rawMouseY]);

  if (!isSupported || !isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden hidden sm:block">
      {/* Outer Trailing Glowing Ring (Hardware-accelerated with Framer Motion spring) */}
      <motion.div
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/40 bg-white/5 backdrop-blur-[1px] flex items-center justify-center pointer-events-none will-change-transform"
        style={{
          x: smoothX,
          y: smoothY,
        }}
        animate={{
          width: isHovered ? 64 : 32,
          height: isHovered ? 64 : 32,
          borderColor: isHovered ? 'rgba(34, 211, 238, 0.9)' : 'rgba(255, 255, 255, 0.3)',
          backgroundColor: isHovered ? 'rgba(34, 211, 238, 0.12)' : 'rgba(255, 255, 255, 0.03)',
          boxShadow: isHovered
            ? '0 0 20px rgba(34, 211, 238, 0.5), inset 0 0 10px rgba(34, 211, 238, 0.3)'
            : '0 0 10px rgba(255, 255, 255, 0.15)',
          scale: isClicked ? 0.85 : 1,
        }}
        transition={{
          type: 'spring',
          stiffness: 500,
          damping: 30,
        }}
      >
        {hoverText && (
          <span className="text-[9px] uppercase tracking-widest font-mono font-bold text-cyan-300 text-center px-1">
            {hoverText}
          </span>
        )}
      </motion.div>

      {/* Inner Glowing White Dot (Instant response without layout shifts) */}
      <motion.div
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_10px_#22d3ee,0_0_15px_rgba(255,255,255,0.8)] pointer-events-none will-change-transform"
        style={{
          x: rawMouseX,
          y: rawMouseY,
        }}
        animate={{
          scale: isHovered ? 1.4 : isClicked ? 0.6 : 1,
        }}
        transition={{
          duration: 0.15,
        }}
      />
    </div>
  );
};
