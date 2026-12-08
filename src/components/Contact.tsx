"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { onReady, prefersReducedMotion } from "@/lib/motion";
import { site } from "@/data/site";
import { Button, Eyebrow, cx } from "./ui";
import { Icon } from "./Icon";

export default function Contact() {
  const box = useRef<HTMLDivElement>(null);
  const [toast, setToast] = useState("");

  useGSAP(() => {
    if (prefersReducedMotion()) return;
    const off = onReady(() => {
      gsap.fromTo(box.current, { scale: 0.93 }, { scale: 1, ease: "none", scrollTrigger: { trigger: box.current, start: "top bottom", end: "top 35%", scrub: true } });
      gsap.from("[data-letter]", { yPercent: 105, duration: 1, stagger: 0.05, ease: "expo.out", scrollTrigger: { trigger: "[data-wordmark]", start: "top 98%", once: true } });
    });
    return () => off();
  }, { scope: box });

  const copy = async () => {
    try { await navigator.clipboard.writeText(site.email); setToast(`Email copied — ${site.email}`); }
    catch { location.href = `mailto:${site.email}`; }
    setTimeout(() => setToast(""), 2200);
  };

  const glow = (e: React.MouseEvent) => {
    const r = box.current!.getBoundingClientRect();
    box.current!.style.setProperty("--gx", `${e.clientX - r.left}px`);
    box.current!.style.setProperty("--gy", `${e.clientY - r.top}px`);
  };

  const profiles = Object.entries(site.links).filter(([, url]) => url);
  const word = site.domain.split(".")[0].toUpperCase();

  return (
    <section id="contact" data-theme="dark" className="px-2 pb-2 sm:px-4 sm:pb-4">
      <div
        ref={box}
        onMouseMove={glow}
        className="relative origin-top overflow-hidden rounded-3xl bg-ink px-[22px] pt-[84px] pb-7 text-white [--gx:30%] [--gy:30%] sm:rounded-[32px] sm:px-[max(24px,calc((100%-1200px)/2+24px))] sm:pt-[110px] sm:pb-8"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(650px_circle_at_var(--gx)_var(--gy),rgba(255,255,255,.09),transparent_60%)]" />
        <Eyebrow dim reveal className="relative">Have an app idea?</Eyebrow>
        <h2 data-split="chars" className="relative mt-5 mb-11 max-w-[14ch] text-[clamp(44px,7.6vw,104px)] leading-[0.98] tracking-[-0.045em]">
          Let’s build the app your users can’t put down.
        </h2>
        <div data-reveal className="relative flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button href={`mailto:${site.email}?subject=New%20project%20inquiry`} variant="light" size="lg" icon="arrowUR" magnetic className="justify-center">Email me</Button>
          <Button onClick={copy} variant="ghost" size="lg" iconLeft="mail" magnetic className="justify-center">
            <span className="truncate">{site.email}</span><Icon name="copy" className="size-[15px] opacity-50" />
          </Button>
          <Button href={site.phoneHref} variant="ghost" size="lg" iconLeft="phone" magnetic className="justify-center">{site.phone}</Button>
          {site.links.upwork && <Button href={site.links.upwork} variant="ghost" size="lg" icon="arrowUR" magnetic className="justify-center">Hire me on Upwork</Button>}
        </div>
        <p data-reveal className="relative mt-[22px] flex items-center gap-2 text-sm text-mute-d">
          <span className="ping-ring size-[7px] rounded-full bg-white text-white" />{site.availability}
        </p>

        <div data-wordmark aria-hidden="true" className="relative mt-16 flex justify-between overflow-hidden pt-[0.02em] pr-[0.06em] pb-[0.04em] font-head text-[clamp(64px,16.5vw,240px)] leading-[0.8] font-semibold tracking-[-0.05em] select-none sm:mt-[100px]">
          {[...`${word}`].map((ch, i) => (
            <span key={i} data-letter className="inline-block text-outline transition-[-webkit-text-fill-color,-webkit-text-stroke-color] duration-500 [--outline:#474747] hover:[-webkit-text-fill-color:#fff] hover:[-webkit-text-stroke-color:#fff]">{ch}</span>
          ))}
        </div>

        <footer className="relative mt-7 flex flex-col items-start gap-4 border-t border-[#262626] pt-[26px] text-[13.5px] text-[#bdbdbd] sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} {site.name} — {site.role}</span>
          <nav aria-label="Footer" className="flex flex-wrap gap-6">
            {profiles.map(([k, url]) => (
              <a key={k} href={url} target="_blank" rel="noopener" className="capitalize transition-colors hover:text-white">{k === "github" ? "GitHub" : k === "linkedin" ? "LinkedIn" : k}</a>
            ))}
            <a href={`mailto:${site.email}`} className="transition-colors hover:text-white">Email</a>
            <a href="#top" className="group inline-flex items-center gap-1.5 transition-colors hover:text-white">Back to top <Icon name="arrowUp" className="size-[13px] group-hover:-translate-y-[3px]" /></a>
          </nav>
        </footer>
      </div>

      <div role="status" aria-live="polite" className={cx(
        "glass-dark pointer-events-none fixed bottom-7 left-1/2 z-[160] -translate-x-1/2 rounded-full px-[18px] py-3 text-sm font-medium text-white transition-[opacity,translate] duration-500 ease-out-expo",
        toast ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0",
      )}>{toast}</div>
    </section>
  );
}
