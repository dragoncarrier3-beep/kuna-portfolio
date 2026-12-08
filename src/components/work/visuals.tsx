"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";
import { openLightbox, type LightboxItem } from "@/lib/lightbox";
import { cx } from "../ui";
import { Icon } from "../Icon";

const A = "/assets/real";
/* eslint-disable @next/next/no-img-element */

function Badge({ icon, name, note, light }: { icon: string; name: string; note: string; light?: boolean }) {
  return (
    <span className={cx("absolute top-3.5 left-4 z-[3] flex items-center gap-2 rounded-[14px] border py-1.5 pr-3 pl-1.5",
      light ? "border-white/70 bg-white/85 text-ink" : "border-white/15 bg-[#121212]/70 text-white")}>
      <img src={icon} alt="" className="size-[30px] rounded-[9px] object-cover" />
      <span>
        <b className="block font-head text-[13px] leading-tight font-semibold">{name}</b>
        <small className={cx("block text-[10.5px] leading-tight", light ? "text-[#3c3c3c]" : "text-[#d0d0d0]")}>{note}</small>
      </span>
    </span>
  );
}

/** Wrapper for the four app cards: spotlight + click-through + cursor label. */
export function VisualFrame({ children, className, href, num, light }: { children: React.ReactNode; className?: string; href?: string; num: string; light?: boolean }) {
  return (
    <div
      data-spot
      data-cursor="Visit"
      onClick={() => href && window.open(href, "_blank", "noopener")}
      className={cx("spot group/vis relative grid h-[270px] cursor-pointer place-items-center overflow-hidden sm:h-[310px]", light && "[--spot:rgb(0_0_0/.07)]", className)}
    >
      <span className="absolute top-[18px] right-5 z-[3] font-mono text-[11px] text-[#8c8c8c]">{num}</span>
      {children}
    </div>
  );
}

export function ZefyVisual() {
  const names = ["emma", "hugo", "lena", "liam", "margarita", "amara", "miguel", "sophie", "steve", "mio", "maria", "rui"];
  const cards = (dup: boolean) => names.map((n) => (
    <img key={`${n}${dup}`} src={`${A}/zefy/card-${n}.webp`} alt={dup ? "" : `Zefy profile card — ${n}`} loading="lazy" width={300} height={537}
      className="mr-3.5 h-[196px] w-auto flex-none drop-shadow-[0_14px_22px_rgba(0,0,0,.45)] sm:h-56" />
  ));
  return (
    <>
      <div data-inner className="absolute inset-0 flex items-center overflow-hidden pt-11">
        <div className="flex w-max animate-rail group-hover/vis:[animation-play-state:paused]">{cards(false)}<span aria-hidden="true" className="contents">{cards(true)}</span></div>
      </div>
      <Badge icon="/assets/apps/zefy/icon.webp" name="Zefy" note="★ 4.5 on the App Store" />
    </>
  );
}

export function KismatVisual() {
  const shots = [
    { f: "04-verify", alt: "Kismat — verified by a live selfie", c: "-rotate-10 translate-y-[54px] group-hover/vis:-rotate-15 group-hover/vis:-translate-x-4 group-hover/vis:translate-y-11" },
    { f: "09-profile", alt: "Kismat — profile", c: "relative z-[2] scale-106 translate-y-[30px] group-hover/vis:translate-y-3.5" },
    { f: "03-match", alt: "Kismat — it's a match", c: "rotate-10 translate-y-[54px] group-hover/vis:rotate-15 group-hover/vis:translate-x-4 group-hover/vis:translate-y-11" },
  ];
  return (
    <>
      <img src={`${A}/kismat/hero.webp`} alt="" loading="lazy" className="absolute inset-0 size-full object-cover brightness-[.62] transition-transform duration-1000 ease-out-expo group-hover/vis:scale-105" />
      <div data-inner className="absolute inset-0 flex items-end justify-center">
        {shots.map((s) => (
          <img key={s.f} src={`${A}/kismat/${s.f}.webp`} alt={s.alt} loading="lazy" width={520} height={1130}
            className={cx("-mx-4 w-[118px] origin-bottom rounded-[14px] shadow-[0_24px_40px_-16px_rgba(0,0,0,.6)] transition-[rotate,translate,scale] duration-700 ease-out-expo sm:w-[136px]", s.c)} />
        ))}
      </div>
      <Badge icon={`${A}/kismat/logo.webp`} name="Kismat" note="Verified dating · EU" light />
    </>
  );
}

export function WdVisual() {
  const rooms = [["desert", "Desert Nights", "a3", "12.4K"], ["football", "Match Day", "f3", "8.9K"], ["quiz", "Quiz Night", "a6", "5.1K"], ["riyadh", "Riyadh Majlis", "f1", "7.6K"], ["room4", "Paris Café", "a2", "3.8K"], ["room5", "Late Night Talk", "a7", "9.2K"]];
  return (
    <>
      <div data-inner className="mt-11 grid w-[88%] grid-cols-3 gap-[7px] sm:w-[min(370px,84%)] sm:gap-[9px]">
        {rooms.map(([r, n, h, v]) => (
          <span key={r} className="group/tile relative block aspect-square overflow-hidden rounded-[14px] bg-[#222] after:absolute after:inset-0 after:bg-gradient-to-b after:from-transparent after:from-45% after:to-black/70">
            <img src={`${A}/wd/${r}.webp`} alt="" loading="lazy" className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out-expo group-hover/tile:scale-110" />
            <span className="absolute top-1.5 right-1.5 z-[1] flex items-center gap-1 rounded-full bg-black/55 px-1.5 py-1 font-mono text-[9px] leading-none font-semibold text-white">
              <i className="size-[5px] animate-blink rounded-full bg-[#ff5a6e]" />{v}
            </span>
            <span className="absolute inset-x-1.5 bottom-1.5 z-[1] flex items-center gap-[5px] overflow-hidden font-head text-[10.5px] leading-tight font-semibold whitespace-nowrap text-white">
              <img src={`${A}/wd/${h}.webp`} alt="" loading="lazy" className="size-[18px] shrink-0 rounded-full border border-white object-cover" />{n}
            </span>
          </span>
        ))}
      </div>
      <Badge icon={`${A}/wd/icon.webp`} name="WD Live" note="Voice rooms · Live · Clips" />
    </>
  );
}

export function RavkVisual() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current!;
    const video = el.querySelector("video")!;
    const [q, typing, a] = ["[data-q]", "[data-typing]", "[data-a]"].map((s) => el.querySelector<HTMLElement>(s)!);
    const txt = el.querySelector<HTMLElement>("[data-txt]")!;
    const full = txt.textContent || "";
    const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.6, paused: true });
    if (!prefersReducedMotion()) {
      tl.set([q, typing, a], { autoAlpha: 0, y: 12 }).set(txt, { text: "" })
        .to(q, { autoAlpha: 1, y: 0, duration: 0.5, ease: "back.out(2)" }, 0.3)
        .to(typing, { autoAlpha: 1, y: 0, duration: 0.3 }, 1)
        .to(typing, { autoAlpha: 0, duration: 0.2 }, 2.3)
        .to(a, { autoAlpha: 1, y: 0, duration: 0.4 }, 2.4)
        .to(txt, { text: full, duration: 2.4, ease: "none" }, 2.5)
        .to([q, a], { autoAlpha: 0, y: -10, duration: 0.4, stagger: 0.05 }, 7.6);
    }
    const io = new IntersectionObserver(([en]) => {
      if (en.isIntersecting) { tl.play(); video.play().catch(() => {}); } else { tl.pause(); video.pause(); }
    }, { threshold: 0.25 });
    io.observe(el);
    return () => { io.disconnect(); tl.kill(); };
  }, []);

  return (
    <>
      <div ref={root} data-inner className="mt-10 flex items-center gap-3.5 sm:gap-5">
        <div className="relative aspect-[420/568] w-[118px] shrink-0 overflow-hidden rounded-[18px] border border-[#333] bg-[url(/assets/real/ravk/charlie.webp)] bg-cover bg-center sm:w-[146px]">
          <video src={`${A}/ravk/charlie-talk.mp4`} poster={`${A}/ravk/charlie.webp`} muted loop playsInline preload="none" className="size-full object-cover" />
          <span className="absolute bottom-2 left-2 flex items-center gap-[5px] rounded-full bg-black/60 px-[7px] py-1 font-mono text-[8px] tracking-[0.06em] text-white">
            <i className="size-[5px] animate-blink rounded-full bg-white" />CHARLIE · LIVE AI
          </span>
        </div>
        <div className="flex w-[180px] flex-col gap-2.5 text-white sm:w-[230px]">
          <div data-q className="max-w-[90%] self-end rounded-2xl rounded-br bg-white px-3 py-2.5 text-[12.5px] leading-[1.45] text-ink">Help me structure my pitch for Friday.</div>
          <div className="grid items-end justify-items-start [&>*]:[grid-area:1/1]">
            <div data-typing className="flex w-max gap-1 rounded-2xl bg-[#1d1d1d] px-3 py-2.5">
              {[0, 0.18, 0.36].map((d) => <i key={d} className="size-1.5 animate-blink rounded-full bg-white" style={{ animationDelay: `${d}s` }} />)}
            </div>
            <div data-a className="rounded-2xl rounded-bl border-[1.5px] border-[#444] bg-white/5 px-3 py-2.5 text-[12.5px] leading-[1.45]">
              <span data-txt>On it. Problem → traction → ask. Want me to draft the investor email too?</span>
            </div>
          </div>
        </div>
      </div>
      <Badge icon={`${A}/ravk/icon.webp`} name="RAVK" note="Your AI partner" />
    </>
  );
}

const ZUNA_LABELS = ["SPORTSBOOK", "CASINO · SLOTS", "LIVE MATCH TRACKER", "CASINO LOBBY", "IN-PLAY BETTING"];

export function ZunaSlides({ gallery }: { gallery: LightboxItem[] }) {
  const [i, setI] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const first = useRef(true);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let t: ReturnType<typeof setInterval> | undefined;
    const io = new IntersectionObserver(([en]) => {
      clearInterval(t);
      if (en.isIntersecting) t = setInterval(() => setI((v) => (v + 1) % gallery.length), 3600);
    });
    io.observe(root.current!);
    return () => { io.disconnect(); clearInterval(t); };
  }, [gallery.length]);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (label.current) gsap.to(label.current, { duration: 0.6, scrambleText: { text: ZUNA_LABELS[i] ?? "", chars: "upperCase", speed: 0.6 } });
  }, [i]);

  return (
    <div ref={root} data-spot className="spot relative flex flex-col justify-center gap-3.5 overflow-hidden bg-ink p-4 sm:p-[30px]">
      <button data-inner data-cursor="Open" aria-label="Open ZunaBet screenshots" onClick={() => openLightbox(gallery, i)}
        className="relative z-[2] block aspect-[1600/758] w-full overflow-hidden rounded-xl border border-[#2a2a2a] bg-[#111]">
        {gallery.map((g, k) => (
          <img key={g.src} src={g.src} alt={`ZunaBet — ${g.caption}`} loading="lazy" width={1600} height={758}
            className={cx("absolute inset-0 size-full object-cover transition-[opacity,transform] duration-[900ms,4000ms]", k === i ? "scale-100 opacity-100" : "scale-106 opacity-0")} />
        ))}
      </button>
      <div className="relative z-[2] flex items-center justify-between">
        <span ref={label} className="font-mono text-[11px] tracking-[0.08em] text-mute-d">{ZUNA_LABELS[0]}</span>
        <span className="flex gap-1.5">
          {gallery.map((g, k) => (
            <button key={g.src} data-dot aria-label={`Show ${g.caption}`} onClick={() => setI(k)} className="relative h-[3px] w-[22px] overflow-hidden rounded bg-[#333]">
              {k === i && <i key={i} className="absolute inset-0 origin-left animate-dotfill bg-white" />}
            </button>
          ))}
        </span>
      </div>
    </div>
  );
}

export function SpecBrowser({ gallery }: { gallery: LightboxItem[] }) {
  return (
    <div data-spot className="spot flex flex-col items-center justify-center gap-3.5 overflow-hidden bg-soft p-4 [--spot:rgb(0_0_0/.07)] sm:p-7">
      <button data-inner data-cursor="Scroll" aria-label="Open SPEC Aviation screenshots" onClick={() => openLightbox(gallery, 0)}
        className="group/br relative z-[2] block w-full overflow-hidden rounded-xl border border-line bg-white text-left shadow-[0_30px_50px_-30px_rgba(0,0,0,.35)]">
        <span className="flex items-center gap-1.5 border-b border-line px-3 py-2.5">
          {[0, 1, 2].map((d) => <i key={d} className="size-[9px] rounded-full bg-[#d6d6d6]" />)}
          <span className="ml-3 max-w-[220px] flex-1 rounded-md bg-soft px-2.5 py-1 font-mono text-[10px] text-[#999]">spec-aviation · charter</span>
        </span>
        <span className="block h-60 overflow-hidden sm:h-[360px]">
          <img src="/assets/work/spec-full.webp" alt="SPEC Aviation full page" loading="lazy" width={1200} height={2500}
            className="w-full transition-transform duration-[6000ms] ease-[cubic-bezier(.45,0,.2,1)] group-hover/br:translate-y-[calc(-100%+240px)] sm:group-hover/br:translate-y-[calc(-100%+360px)]" />
        </span>
      </button>
      <span className="relative z-[2] font-mono text-[10px] tracking-[0.1em] text-mute">HOVER TO SCROLL <Icon name="arrowDown" className="inline size-3" /></span>
    </div>
  );
}
