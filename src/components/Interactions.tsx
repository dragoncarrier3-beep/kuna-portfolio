"use client";

import { useEffect } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { hasFinePointer, onReady, prefersReducedMotion } from "@/lib/motion";

/**
 * Page-wide motion driven by data attributes, so sections stay simple markup:
 *  data-split            heading reveals line by line (data-split="chars" → by character)
 *  data-reveal           fades up when it enters the viewport
 *  data-manifesto        words fill in as you scroll
 *  data-line             line draws in
 *  data-stack            chips pop in
 *  data-ai-list / data-svc   staggered entries
 *  data-magnetic         element is pulled toward the pointer
 *  data-spot             spotlight + inner parallax that follow the pointer
 */
export default function Interactions() {
  useGSAP(() => {
    if (prefersReducedMotion()) return;
    const splits: SplitText[] = [];
    const off = onReady(() => {
      gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
        const chars = el.dataset.split === "chars";
        splits.push(SplitText.create(el, {
          type: chars ? "lines,words,chars" : "lines,words", mask: "lines", linesClass: "split-line", autoSplit: true,
          onSplit: (self) => gsap.from(chars ? self.chars : self.lines, {
            yPercent: 110, duration: chars ? 0.7 : 0.8, stagger: chars ? 0.01 : 0.06, ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 94%", once: true },
          }),
        }));
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => gsap.from(el, {
        y: 24, autoAlpha: 0, duration: 0.7, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 96%", once: true },
      }));

      const man = document.querySelector<HTMLElement>("[data-manifesto]");
      if (man) splits.push(SplitText.create(man, {
        type: "words", autoSplit: true,
        onSplit: (self) => gsap.fromTo(self.words, { color: "#d2d2d2" }, { color: "#0a0a0a", stagger: 0.1, ease: "none",
          scrollTrigger: { trigger: man, start: "top 80%", end: "bottom 50%", scrub: true } }),
      }));

      gsap.from("[data-line]", { scaleX: 0, duration: 0.9, ease: "expo.inOut", stagger: 0.08, scrollTrigger: { trigger: "[data-line]", start: "top 92%", once: true } });
      gsap.from("[data-svc]", { y: 40, autoAlpha: 0, duration: 0.7, stagger: 0.05, ease: "expo.out", scrollTrigger: { trigger: "[data-svc]", start: "top 92%", once: true } });
      gsap.from("[data-ai-row]", { y: 24, autoAlpha: 0, duration: 0.6, stagger: 0.05, ease: "expo.out", scrollTrigger: { trigger: "[data-ai-list]", start: "top 92%", once: true } });
      gsap.from("[data-stack] dd > span", { y: 12, autoAlpha: 0, scale: 0.94, duration: 0.45, stagger: 0.015, ease: "back.out(2)", scrollTrigger: { trigger: "[data-stack]", start: "top 92%", once: true } });
    });
    return () => { off(); splits.forEach((s) => s.revert()); };
  });

  // pointer effects
  useEffect(() => {
    if (!hasFinePointer() || prefersReducedMotion()) return;
    const cleanups: (() => void)[] = [];

    document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
      const xTo = gsap.quickTo(el, "x", { duration: 0.8, ease: "elastic.out(1, 0.4)" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.8, ease: "elastic.out(1, 0.4)" });
      const move = (e: MouseEvent) => {
        const r = el.getBoundingClientRect();
        xTo((e.clientX - r.left - r.width / 2) * 0.28);
        yTo((e.clientY - r.top - r.height / 2) * 0.38);
      };
      const leave = () => { xTo(0); yTo(0); };
      el.addEventListener("mousemove", move); el.addEventListener("mouseleave", leave);
      cleanups.push(() => { el.removeEventListener("mousemove", move); el.removeEventListener("mouseleave", leave); });
    });

    document.querySelectorAll<HTMLElement>("[data-spot]").forEach((el) => {
      const inner = el.querySelector<HTMLElement>("[data-inner]");
      const xTo = inner && gsap.quickTo(inner, "x", { duration: 0.9, ease: "power3" });
      const yTo = inner && gsap.quickTo(inner, "y", { duration: 0.9, ease: "power3" });
      const move = (e: MouseEvent) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        el.style.setProperty("--mx", `${px * 100}%`); el.style.setProperty("--my", `${py * 100}%`);
        if (xTo && yTo) { xTo((px - 0.5) * 18); yTo((py - 0.5) * 14); }
      };
      const leave = () => { if (xTo && yTo) { xTo(0); yTo(0); } };
      el.addEventListener("mousemove", move); el.addEventListener("mouseleave", leave);
      cleanups.push(() => { el.removeEventListener("mousemove", move); el.removeEventListener("mouseleave", leave); });
    });

    return () => cleanups.forEach((f) => f());
  }, []);

  return null;
}
