"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { onReady, prefersReducedMotion } from "@/lib/motion";
import { heroChecks, liveProducts, rotatingWords, stats } from "@/data/content";
import { Button, cx } from "../ui";
import { Icon } from "../Icon";
import DotCanvas from "./DotCanvas";
import Rotator from "./Rotator";
import PhoneStage from "./PhoneStage";

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (prefersReducedMotion()) {
      gsap.set(".hero-in", { autoAlpha: 1 });
      return;
    }
    const tl = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });
    tl.set(".hero-in", { autoAlpha: 1 })
      .from(".hero-line", { yPercent: 118, duration: 1, stagger: 0.07 }, 0)
      .from(".hero-fade", { y: 24, autoAlpha: 0, duration: 0.8, stagger: 0.05 }, 0.15)
      .from(".hero-phone", { y: 120, autoAlpha: 0, duration: 1.1, stagger: 0.08 }, 0.05)
      .from(".hero-chip", { scale: 0.6, autoAlpha: 0, duration: 0.8, stagger: 0.08, ease: "back.out(1.7)" }, 0.5)
      .from(".hero-stat", { y: 20, autoAlpha: 0, duration: 0.7, stagger: 0.05 }, 0.35);

    // count-up numbers
    const counters = gsap.utils.toArray<HTMLElement>("[data-count-to]").map((el) => {
      const o = { v: 0 }, to = Number(el.dataset.countTo);
      el.textContent = "0";
      return gsap.to(o, { v: to, duration: 2, ease: "power3.out", paused: true, onUpdate: () => { el.textContent = String(Math.round(o.v)); } });
    });

    // gentle scroll parallax
    gsap.to(".hero-copy", { y: -50, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
    gsap.to(".hero-stage", { y: -90, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });

    const off = onReady(() => { tl.play(); counters.forEach((c) => c.delay(0.4).play()); });
    return () => off();
  }, { scope: root });

  return (
    <section ref={root} id="top" className="relative overflow-hidden pt-[118px] sm:pt-[150px]">
      <div className="dot-grid pointer-events-none absolute inset-0 z-0" aria-hidden="true" />
      <DotCanvas />

      <div className="wrap relative z-[1] grid items-center gap-10 lg:grid-cols-[1fr_.9fr] lg:gap-6 xl:grid-cols-[1.12fr_1fr] xl:gap-10">
        <div className="hero-copy">
          <span className="hero-in hero-fade inline-flex items-center gap-2.5 rounded-full border-[1.5px] border-ink bg-white px-4 py-2 font-mono text-[11px] leading-none tracking-[0.06em]">
            <i className="ping-ring size-[7px] rounded-full bg-ink text-ink" />
            AVAILABLE FOR NEW PROJECTS
          </span>

          <h1 aria-label={`I build ${rotatingWords[0]} apps people open every day.`}
            className="hero-in my-7 text-[clamp(32px,10vw,52px)] leading-[0.98] font-medium tracking-[-0.045em] sm:my-7 lg:text-[clamp(44px,5.4vw,66px)]">
            <span aria-hidden="true" className="block overflow-hidden pt-[0.04em] pb-[0.12em] -mb-[0.12em]">
              <span className="hero-line relative block whitespace-nowrap">I build <Rotator words={rotatingWords} /></span>
            </span>
            <span aria-hidden="true" className="block overflow-hidden pt-[0.04em] pb-[0.12em] -mb-[0.12em]">
              <span className="hero-line block whitespace-nowrap">apps people open</span>
            </span>
            <span aria-hidden="true" className="block overflow-hidden pt-[0.04em] pb-[0.12em] -mb-[0.12em]">
              <span className="hero-line block whitespace-nowrap">every day.</span>
            </span>
          </h1>

          <p className="hero-in hero-fade max-w-[46ch] text-[16.5px] text-[#3d3d3d] sm:text-lg lg:max-xl:text-[17px]">
            AI full-stack developer for <strong className="font-semibold text-ink">dating, live streaming, fitness &amp; wellness and betting</strong> apps — from first screen to App Store, with AI for matching, translation, verification and moderation.
          </p>

          <div className="hero-in hero-fade mt-8 mb-6 flex flex-wrap gap-3">
            <Button href="#work" icon="arrowDown" magnetic>See my work</Button>
            <Button href="#contact" variant="line" magnetic>Start a project</Button>
          </div>

          <ul className="hero-in hero-fade flex flex-col gap-2 text-[13.5px] text-[#3d3d3d] sm:flex-row sm:flex-wrap sm:gap-x-[22px]">
            {heroChecks.map((c) => (
              <li key={c} className="flex items-center gap-[7px]"><Icon name="check" className="size-3.5" />{c}</li>
            ))}
          </ul>
        </div>

        {/* phones: scale down instead of reflowing */}
        <div className="hero-stage hero-in relative mx-auto w-[620px] max-w-none [zoom:.54] xs:[zoom:.64] sm:[zoom:.92] md:[zoom:1] lg:w-full lg:[zoom:.76] xl:[zoom:1]">
          <PhoneStage />
        </div>
      </div>

      <div className="wrap relative z-[1]">
        <dl className="mt-14 grid grid-cols-2 border-y-[1.5px] border-ink bg-white md:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.label} className={cx("hero-in hero-stat py-6", i % 2 === 1 && "border-l border-line pl-6", i >= 2 && "border-t border-line md:border-t-0", i === 2 && "md:border-l md:pl-6")}>
              <dt className="font-head text-[44px] leading-none tracking-[-0.03em] tabular-nums">
                <span data-count-to={s.value}>{s.value}</span>{s.suffix}
              </dt>
              <dd className="mt-2.5 text-[13px] text-mute">{s.label}</dd>
            </div>
          ))}
        </dl>

        <div className="hero-in hero-fade flex flex-wrap items-center gap-2.5 pt-[22px]">
          <span className="eyebrow mr-1.5 text-mute">Live products</span>
          {liveProducts.map((p) => {
            const inner = (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.icon} alt="" className={cx("size-[34px] shrink-0 rounded-[10px]", p.contain ? "border border-line bg-white object-contain" : "object-cover")} />
                <span>
                  <b className="block font-head text-[13px] leading-tight font-semibold">{p.name}</b>
                  <small className="hidden text-[11px] leading-tight text-mute sm:block">{p.note}</small>
                </span>
              </>
            );
            const cls = "flex items-center gap-2.5 rounded-full border border-line bg-white/85 py-1.5 pr-3.5 pl-1.5 transition-[border-color,translate,box-shadow] duration-300";
            return p.href ? (
              <a key={p.name} data-stick href={p.href} target="_blank" rel="noopener" className={cx(cls, "hover:-translate-y-0.5 hover:border-ink hover:shadow-[0_12px_24px_-16px_rgba(0,0,0,.4)]")}>{inner}</a>
            ) : (
              <span key={p.name} className={cls}>{inner}</span>
            );
          })}
        </div>
      </div>

      <a href="#work" aria-label="Scroll to work" className="absolute top-[42%] right-7 z-[2] hidden flex-col items-center gap-3 font-mono text-[10px] tracking-[0.12em] text-mute uppercase min-[1400px]:flex">
        <span className="[writing-mode:vertical-rl]">Scroll</span>
        <i className="relative h-14 w-[1.5px] overflow-hidden bg-line after:absolute after:inset-x-0 after:top-0 after:h-2/5 after:animate-drip after:bg-ink" />
      </a>
    </section>
  );
}
