"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { useFinePointer } from "@/lib/motion";
import { aiFeatures } from "@/data/content";
import { Eyebrow, H2, cx } from "./ui";

const A = "/assets/real";
/* eslint-disable @next/next/no-img-element */

/** Feature list with a glass preview card that follows the pointer (desktop). */
export default function AiFeatures() {
  const [active, setActive] = useState(-1);
  const fine = useFinePointer();
  const card = useRef<HTMLDivElement>(null);
  const mover = useRef<{ x: (v: number) => void; y: (v: number) => void } | null>(null);
  const first = useRef(true);

  useEffect(() => {
    if (!card.current) return;
    mover.current = {
      x: gsap.quickTo(card.current, "x", { duration: 0.55, ease: "power3" }),
      y: gsap.quickTo(card.current, "y", { duration: 0.55, ease: "power3" }),
    };
  }, []);

  const onMove = (e: React.MouseEvent) => {
    if (!fine || !card.current || !mover.current) return;
    const x = Math.min(e.clientX + 28, innerWidth - 290), y = Math.max(16, Math.min(e.clientY - 90, innerHeight - 240));
    if (first.current) { gsap.set(card.current, { x, y }); first.current = false; } else { mover.current.x(x); mover.current.y(y); }
  };

  return (
    <section id="ai" className="relative py-24 md:py-32">
      <div className="wrap grid items-start gap-9 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
        <div className="lg:sticky lg:top-[130px]">
          <Eyebrow reveal>AI in production</Eyebrow>
          <H2 size="md" className="mt-4">AI that makes social apps safer, smarter and stickier.</H2>
          <p data-reveal className="mt-3.5 max-w-[42ch] text-mute">
            Every feature in this list is live inside one of the apps above.{fine && " Hover a row to preview it."}
          </p>
        </div>
        <ol data-ai-list className="border-t-[1.5px] border-ink" onMouseMove={onMove} onMouseLeave={() => { setActive(-1); first.current = true; }}>
          {aiFeatures.map((f, i) => (
            <li key={f.title} data-ai-row onMouseEnter={() => setActive(i)}
              className="group relative flex items-center gap-3.5 overflow-hidden border-b border-line px-1.5 py-[22px] transition-[color,padding] duration-500 ease-swift before:absolute before:inset-0 before:origin-bottom before:scale-y-0 before:bg-ink before:transition-transform before:duration-500 before:ease-swift hover:pl-7 hover:text-white hover:before:scale-y-100 sm:gap-[22px] sm:px-3.5 sm:py-7">
              <span className="relative font-mono text-xs text-mute transition-colors group-hover:text-[#888]">0{i + 1}</span>
              <span className="relative flex-1 font-head text-[17px] leading-tight tracking-[-0.015em] sm:text-[22px]">{f.title}</span>
              <span className="relative rounded-full border-[1.5px] border-current px-[11px] py-[5px] font-mono text-[10.5px] leading-none tracking-[0.05em]">{f.app}</span>
            </li>
          ))}
        </ol>
      </div>

      {/* floating glass preview */}
      <div ref={card} aria-hidden="true" className={cx("pointer-events-none fixed top-0 left-0 z-[90] w-[270px] transition-[opacity,scale] duration-300 ease-out-expo", fine && active >= 0 ? "scale-100 opacity-100" : "scale-80 opacity-0")}>
        <div className="glass-dark flex flex-col gap-2.5 rounded-[20px] p-[18px] text-white">
          <Preview i={Math.max(active, 0)} key={active} />
        </div>
      </div>
    </section>
  );
}

const K = ({ img, children }: { img?: string; children: React.ReactNode }) => (
  <span className="flex items-center gap-[7px] font-mono text-[10px] tracking-[0.08em] text-[#a5a5a5]">
    {img && <img loading="lazy" src={img} alt="" className="size-5 rounded-full object-cover" />}{children}
  </span>
);

function Preview({ i }: { i: number }) {
  switch (i) {
    case 0: return (<>
      <K img={`${A}/zefy/ava-miguel.webp`}>ZEFY · PT → EN</K>
      <div className="rounded-xl bg-white/12 px-3 py-2.5 text-[13px] leading-snug">Olá! Tudo bem contigo?</div>
      <div className="rounded-xl bg-white px-3 py-2.5 text-[13px] leading-snug text-ink">Hi! How are you doing?</div>
    </>);
    case 1: return (<>
      <K>COMPATIBILITY</K>
      <div className="flex items-center gap-2.5">
        <img loading="lazy" src={`${A}/zefy/ava-emma.webp`} alt="" className="size-[46px] rounded-full border-2 border-white object-cover" />
        <div className="relative size-[84px]">
          <svg viewBox="0 0 80 80" className="size-full -rotate-90"><circle cx="40" cy="40" r="34" fill="none" stroke="#333" strokeWidth="6" />
            <circle cx="40" cy="40" r="34" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeDasharray="213.6" strokeDashoffset="213.6" className="animate-arc" /></svg>
          <b className="absolute inset-0 grid place-items-center font-head text-xl">92%</b>
        </div>
        <img loading="lazy" src={`${A}/zefy/ava-hugo.webp`} alt="" className="size-[46px] rounded-full border-2 border-white object-cover" />
      </div>
      <small className="text-xs text-[#bdbdbd]">Emma &amp; Hugo · shared: travel · music · intent</small>
    </>);
    case 2: return (<>
      <K>LIVENESS CHECK</K>
      <div className="relative size-[76px] overflow-hidden rounded-full border-2 border-dashed border-white">
        <img loading="lazy" src={`${A}/kismat/ava-australian.webp`} alt="" className="size-full rounded-full object-cover" />
        <span className="absolute inset-x-1.5 h-0.5 animate-scan bg-white shadow-[0_0_10px_#fff]" />
      </div>
      <small className="text-xs text-[#bdbdbd]">Turn head ← → · Blink · Score 0.98</small>
    </>);
    case 3: return (<>
      <K>PHOTO MODERATION</K>
      <div className="relative grid h-[90px] place-items-center overflow-hidden rounded-xl">
        <img loading="lazy" src={`${A}/zefy/ava-lena.webp`} alt="" className="absolute -inset-2.5 size-[calc(100%+20px)] object-cover blur-[9px]" />
        <span className="relative rounded-full bg-white px-2.5 py-1.5 font-mono text-[11px] font-semibold tracking-[0.08em] text-ink">BLOCKED</span>
      </div>
      <small className="text-xs text-[#bdbdbd]">AI-generated face detected</small>
    </>);
    default: return (<>
      <K img={`${A}/ravk/charlie.webp`}>RAVK · MORNING BRIEFING</K>
      <div className="rounded-xl bg-white px-3 py-2.5 text-[13px] leading-snug text-ink">3 meetings today. Investor email drafted — want to review it?</div>
      <small className="text-xs text-[#bdbdbd]">Remembered from last week</small>
    </>);
  }
}
