"use client";

import { useSyncExternalStore } from "react";
import type Lenis from "lenis";

/* ---------- environment ---------- */
export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const hasFinePointer = () =>
  typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/** React hook: true on devices with a mouse/trackpad (false during SSR). */
export function useFinePointer() {
  return useSyncExternalStore(
    (cb) => { const m = window.matchMedia("(hover: hover) and (pointer: fine)"); m.addEventListener("change", cb); return () => m.removeEventListener("change", cb); },
    () => hasFinePointer(),
    () => false,
  );
}

/* ---------- "page ready" signal (loader finished) ---------- */
let ready = false;
const subscribers = new Set<() => void>();

export function onReady(cb: () => void) {
  if (ready) { cb(); return () => {}; }
  subscribers.add(cb);
  return () => { subscribers.delete(cb); };
}

export function markReady() {
  if (ready) return;
  ready = true;
  subscribers.forEach((cb) => cb());
  subscribers.clear();
}

/* ---------- smooth scroll (Lenis instance is set by <MotionProvider>) ---------- */
let lenis: Lenis | null = null;
export const setLenis = (l: Lenis | null) => { lenis = l; };
export const getLenis = () => lenis;

export function scrollToTarget(target: string | number) {
  const el = typeof target === "string" ? (target === "#top" ? 0 : document.querySelector<HTMLElement>(target)) : target;
  if (el === null) return;
  if (lenis) {
    lenis.scrollTo(el as HTMLElement | number, { offset: el === 0 ? 0 : -90, duration: 0.9 });
  } else {
    const top = el === 0 ? 0 : (el as HTMLElement).getBoundingClientRect().top + window.scrollY - 90;
    window.scrollTo({ top, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }
}

export function lockScroll(on: boolean) {
  if (lenis) { if (on) lenis.stop(); else lenis.start(); }
  document.documentElement.style.overflow = on ? "hidden" : "";
}
