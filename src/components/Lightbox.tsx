"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { lockScroll, prefersReducedMotion } from "@/lib/motion";
import { subscribeLightbox, type LightboxItem } from "@/lib/lightbox";
import { Icon } from "./Icon";
import { cx } from "./ui";

/** Frosted-glass screenshot viewer. Tall images scroll inside. */
export default function Lightbox() {
  const [items, setItems] = useState<LightboxItem[]>([]);
  const [idx, setIdx] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<Element | null>(null);
  const open = items.length > 0;

  useEffect(() => subscribeLightbox((list, i) => {
    lastFocus.current = document.activeElement;
    setItems(list); setIdx(i);
  }), []);

  const close = useCallback(() => {
    const done = () => { setItems([]); (lastFocus.current as HTMLElement | null)?.focus?.(); };
    if (prefersReducedMotion()) done();
    else gsap.to(root.current, { autoAlpha: 0, duration: 0.3, onComplete: done });
  }, []);
  const go = useCallback((d: number) => setIdx((v) => (v + d + items.length) % items.length), [items.length]);

  useEffect(() => {
    if (!open) return;
    lockScroll(true);
    closeBtn.current?.focus();
    if (!prefersReducedMotion()) gsap.fromTo(root.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    addEventListener("keydown", onKey);
    return () => { removeEventListener("keydown", onKey); lockScroll(false); };
  }, [open, close, go]);

  useEffect(() => {
    if (!open || !frame.current) return;
    frame.current.scrollTop = 0;
    if (!prefersReducedMotion()) gsap.fromTo(frame.current, { autoAlpha: 0, scale: 0.97 }, { autoAlpha: 1, scale: 1, duration: 0.5, ease: "expo.out" });
  }, [idx, open]);

  if (!open) return null;
  const item = items[idx];
  const tall = item.src.includes("-full");
  const btn = "lb-btn absolute grid size-[50px] place-items-center rounded-full border border-white/20 bg-white/10 text-white transition-[background-color,scale] duration-300 hover:scale-106 hover:bg-white/20";

  return (
    <div ref={root} role="dialog" aria-modal="true" aria-label="Project screenshots" onClick={(e) => e.target === root.current && close()}
      className="fixed inset-0 z-[180] flex items-center justify-center bg-ink/55 px-3 pt-[70px] pb-[90px] backdrop-blur-[26px] backdrop-saturate-[1.3] sm:px-[90px] sm:py-[60px]">
      <button ref={closeBtn} aria-label="Close" onClick={close} className={cx(btn, "top-[22px] right-[22px]")}><Icon name="x" /></button>
      <button aria-label="Previous" onClick={() => go(-1)} className={cx(btn, "bottom-5 left-[calc(50%-62px)] sm:top-1/2 sm:bottom-auto sm:left-[22px] sm:-mt-[25px]")}><Icon name="arrowL" /></button>
      <figure className="m-0 flex w-full max-w-[1400px] flex-col items-center gap-4">
        <div ref={frame} data-lenis-prevent className="max-h-[80vh] max-w-full overflow-auto overscroll-contain rounded-xl border border-white/12 shadow-[0_40px_80px_-30px_rgba(0,0,0,.8)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={item.src} alt={item.caption} className={cx("w-auto max-w-full", !tall && "max-h-[80vh]")} />
        </div>
        <figcaption className="rounded-full border border-white/12 bg-white/8 px-3.5 py-2 font-mono text-xs text-[#ddd]">
          {item.caption} · {idx + 1} / {items.length}
        </figcaption>
      </figure>
      <button aria-label="Next" onClick={() => go(1)} className={cx(btn, "right-[calc(50%-62px)] bottom-5 sm:top-1/2 sm:right-[22px] sm:bottom-auto sm:-mt-[25px]")}><Icon name="arrowR" /></button>
    </div>
  );
}
