"use client";

import { useEffect, useRef, useState } from "react";
import { markReady } from "@/lib/motion";
import { liveProducts } from "@/data/content";
import { site } from "@/data/site";

/**
 * First-visit intro, driven entirely by CSS (see globals.css → .loader).
 * It starts at first paint and never waits for JavaScript; JS only reports when it's done
 * and lets any click / key / scroll skip it. Hidden on return visits (html.seen).
 */
export default function Loader() {
  const root = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const el = root.current!;
    const html = document.documentElement;
    try { sessionStorage.setItem("kuna-seen", "1"); } catch {}
    if (html.classList.contains("seen") || html.classList.contains("no-motion")) { markReady(); return; }

    let done = false;
    const finish = () => { if (done) return; done = true; markReady(); setTimeout(() => setGone(true), 50); };
    const out = el.getAnimations().find((a) => (a as CSSAnimation).animationName === "loader-out");
    if (!out || out.playState === "finished") finish();
    else out.finished.then(finish).catch(finish);
    const fallback = setTimeout(finish, 6000); // safety net only; normally the CSS animation ends at ~1.75s

    const skip = () => { el.classList.add("is-skip"); };
    const evs = ["pointerdown", "wheel", "keydown", "touchstart"] as const;
    evs.forEach((ev) => window.addEventListener(ev, skip, { once: true, passive: true }));
    return () => { clearTimeout(fallback); evs.forEach((ev) => window.removeEventListener(ev, skip)); };
  }, []);

  if (gone) return null;
  return (
    <div ref={root} aria-hidden="true" className="loader fixed inset-0 z-[300] grid place-items-center rounded-b-[40px] bg-ink text-white">
      <div className="loader-inner flex flex-col items-center gap-7 px-6 text-center">
        <div className="flex gap-2.5 sm:gap-3">
          {liveProducts.map((p, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={p.name} src={p.icon} alt="" width={52} height={52} style={{ ["--i" as string]: i }}
              className={`loader-icon size-10 rounded-xl shadow-[0_10px_24px_-10px_rgba(0,0,0,.8)] sm:size-[52px] sm:rounded-[14px] ${p.contain ? "bg-white object-contain p-0.5" : "object-cover"}`} />
          ))}
        </div>
        <p className="font-head text-lg tracking-[-0.01em] sm:text-xl">
          {site.name} <span className="text-white/45">— {site.role}</span>
        </p>
        <div className="flex items-center gap-3">
          <span className="block h-px w-40 overflow-hidden bg-white/15 sm:w-48"><i className="loader-bar block h-full bg-white" /></span>
          <span className="loader-pct w-9 text-left font-mono text-[11px] text-white/60 tabular-nums">%</span>
        </div>
      </div>
      <div className="loader-inner absolute inset-x-6 bottom-7 flex justify-between font-mono text-[10.5px] tracking-[0.08em] text-white/35 uppercase sm:inset-x-12">
        <span>Dating · Live · Fitness · Betting · AI</span>
        <span className="hidden sm:inline">{site.domain}</span>
      </div>
    </div>
  );
}
