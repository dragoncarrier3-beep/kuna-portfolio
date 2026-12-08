"use client";

import { useEffect, useRef } from "react";
import { hasFinePointer, prefersReducedMotion } from "@/lib/motion";

/** Highlights the dots of the (CSS) dot grid around the pointer. Draws only while the pointer moves. */
export default function DotCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current!, hero = cv.parentElement!;
    if (!hasFinePointer() || prefersReducedMotion()) return;
    const ctx = cv.getContext("2d")!;
    const GAP = 26, R = 150;
    let W = 0, H = 0, mx = -9999, my = -9999, tx = -9999, ty = -9999, raf = 0, inside = false;

    const ro = new ResizeObserver(([en]) => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      W = en.contentRect.width; H = en.contentRect.height;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    });
    ro.observe(hero);

    const draw = () => {
      tx += (mx - tx) * 0.18; ty += (my - ty) * 0.18;
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#0a0a0a";
      const x0 = Math.floor((tx - R) / GAP), x1 = Math.ceil((tx + R) / GAP);
      const y0 = Math.floor((ty - R) / GAP), y1 = Math.ceil((ty + R) / GAP);
      for (let gy = y0; gy <= y1; gy++) for (let gx = x0; gx <= x1; gx++) {
        const x = gx * GAP + GAP / 2, y = gy * GAP + GAP / 2, d = Math.hypot(x - tx, y - ty);
        if (d >= R) continue;
        const e = (1 - d / R) ** 2;
        ctx.globalAlpha = 0.15 + e * 0.6;
        ctx.beginPath(); ctx.arc(x, y, 1.2 + e * 2.4, 0, 6.2832); ctx.fill();
      }
      ctx.globalAlpha = 1;
      const settled = Math.abs(mx - tx) < 0.5 && Math.abs(my - ty) < 0.5;
      raf = inside || !settled ? requestAnimationFrame(draw) : 0;
    };
    const onMove = (e: MouseEvent) => {
      const r = hero.getBoundingClientRect();
      mx = e.clientX - r.left; my = e.clientY - r.top;
      if (!inside) { inside = true; if (tx < -999) { tx = mx; ty = my; } }
      if (!raf) raf = requestAnimationFrame(draw);
    };
    const onLeave = () => { inside = false; mx = my = tx = ty = -9999; cancelAnimationFrame(raf); raf = 0; ctx.clearRect(0, 0, W, H); };
    hero.addEventListener("mousemove", onMove, { passive: true });
    hero.addEventListener("mouseleave", onLeave);
    return () => { ro.disconnect(); cancelAnimationFrame(raf); hero.removeEventListener("mousemove", onMove); hero.removeEventListener("mouseleave", onLeave); };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 size-full" />;
}
