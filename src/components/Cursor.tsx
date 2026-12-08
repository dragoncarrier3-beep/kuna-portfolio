"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { hasFinePointer, prefersReducedMotion } from "@/lib/motion";
import { Icon } from "./Icon";

// The cursor snaps to and morphs around these:
const STICK = ".nav-link, [data-chip], [data-burger], [data-stick], footer a, .lb-btn, [data-dot]";
const LINK = "a, button, [data-magnetic], [data-ai-row], [data-letter]";
const DOT = 10;

/** Senior cursor: blended dot with squash & stretch, snaps to small targets, glass label on media. */
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!hasFinePointer() || prefersReducedMotion()) return;
    const c = ref.current!, label = text.current!;
    document.documentElement.classList.add("has-cursor");

    const cur = { x: innerWidth / 2, y: innerHeight / 2, w: DOT, h: DOT, r: DOT / 2, o: 0 };
    let mx = cur.x, my = cur.y, px = cur.x, py = cur.y, show = 0, down = false;
    let mode: "dot" | "link" | "stick" | "label" = "dot";
    let stick: HTMLElement | null = null, stickR = 0;

    const setMode = (t: Element | null) => {
      if (!t?.closest) { mode = "dot"; stick = null; }
      else {
        const lab = t.closest<HTMLElement>("[data-cursor]");
        const s = t.closest<HTMLElement>(STICK);
        if (lab && !t.closest("[data-links]")) { mode = "label"; stick = null; label.textContent = lab.dataset.cursor || "View"; }
        else if (s) { mode = "stick"; stick = s; stickR = parseFloat(getComputedStyle(s).borderTopLeftRadius) || 0; }
        else if (t.closest(LINK)) { mode = "link"; stick = null; }
        else { mode = "dot"; stick = null; }
      }
      c.dataset.mode = mode;
    };

    const onMove = (e: MouseEvent) => { mx = e.clientX; my = e.clientY; show = 1; };
    const onOver = (e: MouseEvent) => setMode(e.target as Element);
    const onLeave = () => { show = 0; };
    const onDown = () => { down = true; };
    const onUp = () => { down = false; };
    const onScroll = () => { if (mode === "stick") setMode(document.elementFromPoint(mx, my)); };
    addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver);
    document.documentElement.addEventListener("mouseleave", onLeave);
    addEventListener("mousedown", onDown);
    addEventListener("mouseup", onUp);
    addEventListener("scroll", onScroll, { passive: true });

    const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
    const tick = () => {
      let x = mx, y = my, w = DOT, h = DOT, r = DOT / 2;
      if (mode === "stick" && stick?.isConnected) {
        const b = stick.getBoundingClientRect(), pad = 4;
        const cx = b.left + b.width / 2, cy = b.top + b.height / 2;
        w = b.width + pad * 2; h = b.height + pad * 2; r = Math.min(h / 2, stickR + pad);
        x = cx + (mx - cx) * 0.14; y = cy + (my - cy) * 0.14;
      } else if (mode === "link") { w = h = 56; r = 28; }
      else if (mode === "label") { w = h = 98; r = 49; }
      if (down) { w *= 0.82; h *= 0.82; r *= 0.82; }

      const k = mode === "stick" ? 0.24 : 0.2;
      cur.x = lerp(cur.x, x, k); cur.y = lerp(cur.y, y, k);
      cur.w = lerp(cur.w, w, 0.18); cur.h = lerp(cur.h, h, 0.18); cur.r = lerp(cur.r, r, 0.18);
      cur.o = lerp(cur.o, show, 0.15);

      const vx = cur.x - px, vy = cur.y - py; px = cur.x; py = cur.y;
      let sx = 1, sy = 1, rot = 0;
      if (mode === "dot" || mode === "link") {
        const sp = Math.min(Math.hypot(vx, vy) / 28, mode === "dot" ? 0.6 : 0.25);
        sx = 1 + sp; sy = 1 - sp * 0.45; rot = Math.atan2(vy, vx) * 57.2958;
      }
      c.style.width = `${cur.w}px`; c.style.height = `${cur.h}px`; c.style.borderRadius = `${cur.r}px`;
      c.style.opacity = cur.o.toFixed(3);
      c.style.transform = `translate3d(${cur.x - cur.w / 2}px,${cur.y - cur.h / 2}px,0) rotate(${rot}deg) scale(${sx},${sy})`;
    };
    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      document.documentElement.classList.remove("has-cursor");
      removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      removeEventListener("mousedown", onDown);
      removeEventListener("mouseup", onUp);
      removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-mode="dot"
      className="cursor pointer-events-none fixed top-0 left-0 z-[250] hidden size-2.5 place-items-center rounded-full bg-white opacity-0 mix-blend-difference will-change-transform [.has-cursor_&]:grid"
    >
      <span className="cursor-label flex scale-60 items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-ink opacity-0 transition-[opacity,transform] duration-300">
        <span ref={text}>View</span>
        <Icon name="arrowUR" className="size-3" strokeWidth={2.4} />
      </span>
    </div>
  );
}
