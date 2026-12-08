"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { onReady, prefersReducedMotion } from "@/lib/motion";

/** Black pill whose word rolls through the list; the pill width follows the word. */
export default function Rotator({ words }: { words: string[] }) {
  const box = useRef<HTMLSpanElement>(null);
  const word = useRef<HTMLSpanElement>(null);
  const measure = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const rot = box.current!, w = word.current!, m = measure.current!;
    let i = 0, call: gsap.core.Tween | null = null, tl: gsap.core.Timeline | null = null;
    const pad = () => parseFloat(getComputedStyle(rot).paddingLeft) * 2;
    const width = (t: string) => { m.textContent = t; return m.offsetWidth + pad(); };
    const fit = () => gsap.set(rot, { width: width(words[i]) });

    const next = () => {
      i = (i + 1) % words.length;
      tl = gsap.timeline({ onComplete: () => { call = gsap.delayedCall(2.6, next); } })
        .to(w, { yPercent: -115, duration: 0.28, ease: "power3.in" })
        .call(() => { w.textContent = words[i]; })
        .set(w, { yPercent: 115 })
        .to(rot, { width: width(words[i]), duration: 0.45, ease: "expo.inOut" }, "-=0.12")
        .to(w, { yPercent: 0, duration: 0.45, ease: "expo.out" }, "-=0.3");
    };
    const off = onReady(() => {
      fit();
      call = gsap.delayedCall(2.2, next);
    });
    addEventListener("resize", fit);
    document.fonts?.addEventListener?.("loadingdone", fit);
    return () => { off(); call?.kill(); tl?.kill(); removeEventListener("resize", fit); document.fonts?.removeEventListener?.("loadingdone", fit); };
  }, [words]);

  return (
    <>
      <span
        ref={box}
        className="relative inline-flex h-[1.12em] overflow-hidden rounded-[0.16em] bg-ink px-[0.14em] align-baseline leading-[1.1] text-white"
      >
        <span ref={word} className="block whitespace-nowrap">{words[0]}</span>
      </span>
      <span ref={measure} aria-hidden="true" className="invisible absolute -left-[9999px] top-0 whitespace-nowrap" />
    </>
  );
}
