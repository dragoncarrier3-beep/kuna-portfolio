"use client";

import { Fragment, useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";
import { marqueeBig, marqueeSmall } from "@/data/content";
import { cx } from "./ui";

/** Two rows that speed up and lean with scroll velocity, and flip direction when you scroll up. */
export default function Marquee() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const el = root.current!;
    let on = true, vel = 0, dir = 1, lastY = scrollY;
    const rows = [...el.querySelectorAll<HTMLElement>("[data-row]")].map((row) => {
      const track = row.firstElementChild as HTMLElement;
      return { row, track, d: Number(row.dataset.row), w: track.offsetWidth, x: Number(row.dataset.row) > 0 ? 0 : -track.offsetWidth, skew: gsap.quickSetter(row, "skewX", "deg") };
    });
    const onResize = () => rows.forEach((r) => { r.w = r.track.offsetWidth; });
    const onScroll = () => { const y = scrollY; vel = y - lastY; if (vel) dir = vel > 0 ? 1 : -1; lastY = y; };
    const io = new IntersectionObserver(([en]) => { on = en.isIntersecting; });
    io.observe(el);
    addEventListener("resize", onResize);
    addEventListener("scroll", onScroll, { passive: true });
    const tick = (_t: number, dt: number) => {
      vel *= 0.9;
      if (!on) return;
      const f = dt / 16.67, boost = Math.min(Math.abs(vel) * 0.35, 14);
      rows.forEach((r) => {
        r.x = gsap.utils.wrap(-r.w, 0, r.x - (0.9 + boost) * r.d * dir * f);
        gsap.set(r.row, { x: r.x });
        r.skew(gsap.utils.clamp(-8, 8, -vel * 0.25));
      });
    };
    gsap.ticker.add(tick);
    return () => { gsap.ticker.remove(tick); io.disconnect(); removeEventListener("resize", onResize); removeEventListener("scroll", onScroll); };
  }, []);

  const track = (items: string[], small: boolean, copy: number) => (
    <div key={copy} aria-hidden={copy > 0 || undefined} className={cx("flex flex-none items-center", small ? "gap-[22px] pr-[22px]" : "gap-9 pr-9")}>
      {items.map((t, i) => (
        <Fragment key={t}>
          <span className={cx("whitespace-nowrap", small
            ? "font-mono text-[13px] leading-none tracking-[0.08em] text-[#8a8a8a] uppercase"
            : cx("font-head text-[34px] leading-[1.05] tracking-[-0.03em] sm:text-[clamp(30px,4.4vw,60px)]", i % 2 && "text-outline"))}>{t}</span>
          <b className={cx("font-normal", small ? "text-[13px] text-[#444]" : "text-xl text-[#555]")}>{small ? "/" : "✦"}</b>
        </Fragment>
      ))}
    </div>
  );

  return (
    <div ref={root} data-theme="dark" aria-hidden="true" className="mt-16 flex flex-col gap-4 overflow-hidden bg-ink pt-[30px] pb-6 text-white">
      <div data-row="1" className="flex w-max will-change-transform">{[0, 1, 2, 3].map((c) => track(marqueeBig, false, c))}</div>
      <div data-row="-1" className="flex w-max will-change-transform">{[0, 1, 2, 3].map((c) => track(marqueeSmall, true, c))}</div>
    </div>
  );
}
