"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { lockScroll, markReady } from "@/lib/motion";
import { site } from "@/data/site";

const WORDS = ["dating apps", "live rooms", "AI agents"];
const DURATION = 1.1;

/** First-visit intro. Skipped on return visits (html.seen), skippable by any input. */
export default function Loader() {
  const root = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    if (html.classList.contains("seen") || html.classList.contains("no-motion")) {
      markReady(); // the loader is already hidden by CSS (html.seen / html.no-motion)
      return;
    }
    try { sessionStorage.setItem("kuna-seen", "1"); } catch {}

    const el = root.current!;
    const count = el.querySelector<HTMLElement>("[data-count]")!;
    const bar = el.querySelector<HTMLElement>("[data-bar]")!;
    const word = el.querySelector<HTMLElement>("[data-word]")!;
    const fontsReady = Promise.race([document.fonts?.ready ?? Promise.resolve(), new Promise((r) => setTimeout(r, 900))]);
    const o = { v: 0 };
    let exiting = false;

    lockScroll(true);
    el.style.animation = "none";
    const tl = gsap.timeline();
    tl.from(el.querySelectorAll("[data-fade]"), { y: 24, autoAlpha: 0, duration: 0.5, ease: "expo.out", stagger: 0.06 }, 0)
      .to(o, { v: 100, duration: DURATION, ease: "power2.inOut", onUpdate: () => { count.textContent = String(Math.round(o.v)); } }, 0)
      .to(bar, { scaleX: 1, duration: DURATION, ease: "power2.inOut" }, 0);
    WORDS.forEach((w, i) =>
      tl.call(() => {
        gsap.timeline()
          .to(word, { yPercent: -110, duration: 0.1, ease: "power2.in" })
          .call(() => { word.textContent = w; })
          .set(word, { yPercent: 110 })
          .to(word, { yPercent: 0, duration: 0.16, ease: "power3.out" });
      }, undefined, (i + 1) * (DURATION / (WORDS.length + 1))),
    );

    const exit = () => {
      if (exiting) return;
      exiting = true;
      tl.pause();
      fontsReady.then(() => {
        gsap.timeline({ onComplete: () => setGone(true) })
          .to(el.querySelectorAll("[data-fade]"), { y: -20, autoAlpha: 0, duration: 0.3, ease: "power2.in", stagger: 0.03 })
          .to(el, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.75, ease: "expo.inOut" }, 0.15)
          .call(() => { lockScroll(false); markReady(); }, undefined, 0.35);
      });
    };
    tl.call(exit, undefined, DURATION + 0.1);

    const skip = () => exit();
    const evs = ["pointerdown", "wheel", "keydown", "touchstart"] as const;
    evs.forEach((ev) => window.addEventListener(ev, skip, { once: true, passive: true }));
    return () => { tl.kill(); evs.forEach((ev) => window.removeEventListener(ev, skip)); };
  }, []);

  if (gone) return null;
  return (
    <div
      ref={root}
      aria-hidden="true"
      className="loader fixed inset-0 z-[300] flex flex-col justify-between bg-ink px-5 py-7 text-white [clip-path:inset(0%_0%_0%_0%)] sm:px-12"
    >
      <div data-fade className="flex justify-between font-mono text-xs uppercase tracking-[0.08em] text-mute-d">
        <span className="text-white">{site.name}</span>
        <span>{site.role}</span>
      </div>
      <div data-fade className="flex flex-wrap gap-x-[0.3em] font-head text-[clamp(34px,6vw,80px)] leading-none tracking-[-0.04em]">
        <span className="text-[#555]">Building</span>
        <span className="inline-block h-[1.08em] overflow-hidden"><span data-word className="inline-block">dating apps</span></span>
      </div>
      <div data-fade className="flex items-end justify-between gap-6">
        <span className="font-head text-[clamp(64px,14vw,200px)] leading-[0.8] tracking-[-0.06em] tabular-nums">
          <span data-count>0</span><span className="ml-[0.1em] align-top text-[0.3em] text-[#777]">%</span>
        </span>
        <span className="mb-3.5 h-0.5 max-w-[420px] flex-1 overflow-hidden bg-[#262626]">
          <i data-bar className="block h-full origin-left scale-x-0 bg-white" />
        </span>
      </div>
    </div>
  );
}
