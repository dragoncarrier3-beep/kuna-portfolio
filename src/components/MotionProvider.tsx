"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { markReady, prefersReducedMotion, scrollToTarget, setLenis } from "@/lib/motion";

/** Smooth scrolling (Lenis ↔ GSAP ticker), in-page anchor handling, reduced-motion switch. */
export default function MotionProvider() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href")!;
      if (id === "#main" || id.length < 2) return;
      e.preventDefault();
      window.dispatchEvent(new Event("kuna:navigate"));
      scrollToTarget(id);
    };
    document.addEventListener("click", onClick);

    if (prefersReducedMotion()) {
      document.documentElement.classList.add("no-motion");
      markReady();
      return () => document.removeEventListener("click", onClick);
    }

    const lenis = new Lenis({ lerp: 0.16, smoothWheel: true, wheelMultiplier: 1.05, touchMultiplier: 1.2 });
    setLenis(lenis);
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);

    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("load", refresh);
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(null);
    };
  }, []);
  return null;
}
