import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export interface VelocityTelemetry {
  velocity: number;
  blur: number;
  fps: number;
}

/**
 * GSAP Velocity-Based Motion Blur Hook (120 FPS GPU-accelerated)
 * Continuously tracks scroll velocity with GSAP Ticker and applies
 * camera-shutter motion blur (filter: blur(Npx)) to target ref elements.
 * Instantly restores needle-sharp clarity when scroll stops.
 */
export function useScrollVelocityBlur(
  targetRef: React.RefObject<HTMLElement | null>,
  onTelemetryUpdate?: (data: VelocityTelemetry) => void
) {
  const lastScrollY = useRef(typeof window !== 'undefined' ? window.scrollY : 0);
  const lastTime = useRef(typeof performance !== 'undefined' ? performance.now() : 0);
  const isScrolling = useRef(false);
  const scrollTimeout = useRef<number | null>(null);
  const currentBlur = useRef(0);
  const frameCount = useRef(0);
  const lastFpsTime = useRef(performance.now());
  const currentFps = useRef(120);

  useEffect(() => {
    const el = targetRef.current;
    if (el) {
      el.style.willChange = 'transform, filter';
    }

    const onScroll = () => {
      isScrolling.current = true;
      if (scrollTimeout.current) {
        window.clearTimeout(scrollTimeout.current);
      }
      // Instantly detect stop
      scrollTimeout.current = window.setTimeout(() => {
        isScrolling.current = false;
      }, 50);
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    // GSAP Ticker callback synchronized with monitor refresh rate (60Hz / 120Hz / 144Hz)
    const handleTicker = () => {
      const now = performance.now();
      const dt = Math.max((now - lastTime.current) / 1000, 0.001);
      const scrollY = window.scrollY;
      const dy = Math.abs(scrollY - lastScrollY.current);
      
      // Calculate instantaneous scroll velocity in pixels per second
      const velocity = dy / dt;
      lastScrollY.current = scrollY;
      lastTime.current = now;

      // Measure real display FPS
      frameCount.current++;
      if (now - lastFpsTime.current >= 500) {
        currentFps.current = Math.round((frameCount.current * 1000) / (now - lastFpsTime.current));
        frameCount.current = 0;
        lastFpsTime.current = now;
      }

      // Map velocity to motion blur (Threshold > 80px/s, capped at 10px blur)
      let targetBlur = 0;
      if (isScrolling.current && velocity > 80) {
        targetBlur = Math.min((velocity - 80) * 0.0035, 10);
      }

      // Rapid snap back to 0 when stopping or deceleration occurs
      if (!isScrolling.current || velocity < 50) {
        currentBlur.current = gsap.utils.interpolate(currentBlur.current, 0, 0.5);
        if (currentBlur.current < 0.05) currentBlur.current = 0;
      } else {
        currentBlur.current = gsap.utils.interpolate(currentBlur.current, targetBlur, 0.4);
      }

      const blurValue = currentBlur.current;

      // Apply GPU-accelerated filter directly without React re-renders
      if (targetRef.current) {
        if (blurValue > 0.08) {
          targetRef.current.style.filter = `blur(${blurValue.toFixed(2)}px)`;
        } else {
          targetRef.current.style.filter = 'none';
        }
      }

      if (onTelemetryUpdate) {
        onTelemetryUpdate({
          velocity: Math.round(velocity),
          blur: Number(blurValue.toFixed(1)),
          fps: currentFps.current,
        });
      }
    };

    gsap.ticker.add(handleTicker);

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (scrollTimeout.current) window.clearTimeout(scrollTimeout.current);
      gsap.ticker.remove(handleTicker);
      if (el) {
        el.style.filter = 'none';
      }
    };
  }, [targetRef, onTelemetryUpdate]);
}
