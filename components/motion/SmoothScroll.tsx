"use client";

import Lenis from "lenis";
import { useEffect, type ReactNode } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

let activeLenis: Lenis | null = null;

/** Scroll to the top of the page. Uses Lenis when it is active. */
export function scrollToTop() {
  if (activeLenis) {
    activeLenis.scrollTo(0);
    return;
  }
  window.scrollTo(0, 0);
}

/**
 * Buttery smooth scrolling for the whole page.
 * Lenis drives the scroll, and GSAP's ticker drives Lenis, so
 * ScrollTrigger animations stay in sync with the smooth scroll.
 * The plugin turns itself off for visitors who ask for less motion.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | null = null;
    let tick: ((time: number) => void) | null = null;

    const start = () => {
      if (lenis) return;

      lenis = new Lenis({
        duration: 1.15,
        smoothWheel: true,
        syncTouch: false,
        anchors: { offset: -84 },
        autoRaf: false,
      });
      activeLenis = lenis;

      lenis.on("scroll", ScrollTrigger.update);

      tick = (time: number) => lenis?.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      // Web fonts change the page height, so refresh triggers when they are ready.
      document.fonts?.ready.then(() => ScrollTrigger.refresh()).catch(() => {});
    };

    const stop = () => {
      if (!lenis) return;
      if (tick) gsap.ticker.remove(tick);
      lenis.destroy();
      lenis = null;
      activeLenis = null;
      tick = null;
    };

    const sync = () => (reduceQuery.matches ? stop() : start());
    sync();
    reduceQuery.addEventListener("change", sync);

    return () => {
      reduceQuery.removeEventListener("change", sync);
      stop();
    };
  }, []);

  return <>{children}</>;
}

export default SmoothScroll;
