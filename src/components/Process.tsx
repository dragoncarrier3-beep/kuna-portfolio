"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { onReady, prefersReducedMotion } from "@/lib/motion";
import { steps } from "@/data/content";
import { SectionHead } from "./Sections";

/** Timeline that draws itself as you scroll (horizontal on desktop, vertical on mobile). */
export default function Process() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (prefersReducedMotion()) { gsap.set("[data-fill]", { scaleX: 1, scaleY: 1 }); return; }
    const items = gsap.utils.toArray<HTMLElement>("[data-step]");
    const mark = (p: number) => items.forEach((li, i) => { li.dataset.on = String(p >= i / items.length); });
    const mm = gsap.matchMedia();
    const off = onReady(() => {
      const line = (axis: "scaleX" | "scaleY") => gsap.fromTo("[data-fill]", { [axis]: 0 }, { [axis]: 1, ease: "none",
        scrollTrigger: { trigger: root.current, start: "top 78%", end: "bottom 60%", scrub: 0.6, onUpdate: (s) => mark(s.progress) } });
      mm.add("(min-width: 768px)", () => { line("scaleX"); });
      mm.add("(max-width: 767px)", () => { line("scaleY"); });
    });
    return () => { off(); mm.revert(); };
  }, { scope: root });

  return (
    <section id="process" className="relative py-24 md:py-32">
      <div className="wrap">
        <SectionHead title="How we’ll work" note="4 steps · fixed milestones" />
        <div ref={root} className="relative mt-[60px] pl-[34px] md:pl-0">
          <span className="absolute top-0 bottom-0 left-1.5 w-[1.5px] bg-line md:inset-x-0 md:top-1.5 md:bottom-auto md:h-[1.5px] md:w-auto">
            <i data-fill className="block size-full origin-top scale-y-0 bg-ink md:origin-left md:scale-x-0 md:scale-y-100" />
          </span>
          <ol className="grid gap-10 md:grid-cols-4 md:gap-6">
            {steps.map((s, i) => (
              <li key={s.title} data-step data-reveal className="group relative">
                <span className="absolute top-0.5 -left-[34px] z-[1] block size-[13px] rounded-full border-[1.5px] border-ink bg-white transition-[background-color,scale] duration-500 group-data-[on=true]:scale-125 group-data-[on=true]:bg-ink md:static md:mb-[26px]" />
                <span className="eyebrow text-mute">Step 0{i + 1}</span>
                <h3 className="mt-2.5 mb-2 text-2xl md:mt-3">{s.title}</h3>
                <p className="text-[15px] text-mute">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
