"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/data/site";
import { lockScroll } from "@/lib/motion";
import { gsap } from "@/lib/gsap";
import { cx } from "./ui";
import { Icon } from "./Icon";

/** Floating glass header: turns dark over dark sections, highlights the current section, mobile menu. */
export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(false);
  const [current, setCurrent] = useState("");
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);

  // scroll state + progress bar
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      setScrolled(y > 20);
      const probe = 46;
      const darkNow = [...document.querySelectorAll<HTMLElement>('[data-theme="dark"]')].some((s) => {
        const r = s.getBoundingClientRect();
        return r.top <= probe && r.bottom >= probe;
      });
      setDark(darkNow);
      const max = document.documentElement.scrollHeight - innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => { removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);

  // current section
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => en.isIntersecting && setCurrent("#" + en.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    site.nav.forEach((n) => { const s = document.querySelector(n.href); if (s) io.observe(s); });
    return () => io.disconnect();
  }, []);

  // menu: lock scroll, close on Escape / navigation
  const firstRun = useRef(true);
  useEffect(() => {
    if (firstRun.current) firstRun.current = false;
    else lockScroll(open);
    const close = () => setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    addEventListener("kuna:navigate", close);
    addEventListener("keydown", onKey);
    return () => { removeEventListener("kuna:navigate", close); removeEventListener("keydown", onKey); };
  }, [open]);

  // text scramble on nav hover
  useEffect(() => {
    const links = [...(navRef.current?.querySelectorAll<HTMLAnchorElement>("a") ?? [])];
    const fns = links.map((a) => {
      const text = a.textContent || "";
      a.style.width = `${a.offsetWidth}px`;
      const fn = () => gsap.to(a, { duration: 0.6, scrambleText: { text, chars: "upperAndLowerCase", speed: 0.9 }, overwrite: true });
      a.addEventListener("mouseenter", fn);
      return [a, fn] as const;
    });
    return () => fns.forEach(([a, fn]) => a.removeEventListener("mouseenter", fn));
  }, []);

  const onDark = dark || open;
  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 top-0 z-[150] h-0.5 mix-blend-difference" aria-hidden="true">
        <i ref={bar} className="block h-full origin-left scale-x-0 bg-white" />
      </div>

      <header className="fixed inset-x-0 top-2.5 z-[70] px-2.5 sm:top-3.5 sm:px-4">
        <div
          className={cx(
            "ml-auto flex h-[58px] w-max items-center gap-4 rounded-full border border-transparent px-1.5 transition-[background-color,border-color,box-shadow,color] duration-500 md:mx-auto md:h-16 md:w-full md:max-w-[1184px] md:pl-2 md:pr-2.5",
            scrolled && !open && "backdrop-blur-[18px] backdrop-saturate-[1.8]",
            scrolled && !open && !onDark && "border-ink/10 bg-white/60 shadow-[0_10px_40px_-18px_rgba(0,0,0,.25),inset_0_1px_0_rgba(255,255,255,.7)]",
            scrolled && !open && onDark && "border-white/12 bg-[#181818]/50 shadow-[0_10px_40px_-18px_rgba(0,0,0,.6)]",
            onDark ? "text-white" : "text-ink",
          )}
        >
          <nav ref={navRef} aria-label="Main" className="mr-auto hidden gap-0.5 text-[14.5px] font-medium md:flex">
            {site.nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className={cx(
                  "nav-link rounded-full px-[15px] py-[9px] text-center transition-colors",
                  current === n.href && (onDark ? "bg-white/12" : "bg-ink/6"),
                )}
              >
                {n.label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            data-magnetic
            className={cx(
              "relative isolate hidden h-10 items-center gap-2 overflow-hidden rounded-full px-4 text-sm font-semibold transition-colors md:inline-flex",
              onDark ? "bg-white text-ink" : "bg-ink text-white",
            )}
          >
            <span className={cx("ping-ring size-1.5 rounded-full", onDark ? "bg-ink text-ink" : "bg-white text-white")} />
            Hire me <Icon name="arrowUR" className="size-[15px]" />
          </a>

          <button
            data-burger
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="relative size-[46px] rounded-full md:hidden"
          >
            <span className={cx("absolute inset-x-[13px] top-[19px] h-0.5 transition-transform duration-500 ease-swift", onDark ? "bg-white" : "bg-ink", open && "translate-y-[3.5px] rotate-45")} />
            <span className={cx("absolute inset-x-[13px] top-[26px] h-0.5 transition-transform duration-500 ease-swift", onDark ? "bg-white" : "bg-ink", open && "-translate-y-[3.5px] -rotate-45")} />
          </button>
        </div>
      </header>

      {/* mobile menu */}
      <div
        id="mobile-menu"
        aria-hidden={!open}
        data-lenis-prevent
        className={cx(
          "fixed inset-0 z-[65] flex flex-col justify-between bg-ink px-6 pt-28 pb-8 text-white transition-[clip-path,visibility] duration-700 ease-swift md:hidden",
          open ? "visible [clip-path:circle(150%_at_calc(100%-44px)_46px)]" : "invisible [clip-path:circle(0%_at_calc(100%-44px)_46px)]",
        )}
      >
        <nav aria-label="Mobile">
          {[...site.nav, { label: "Contact", href: "#contact" }].map((n, i) => (
            <a
              key={n.href}
              href={n.href}
              style={{ transitionDelay: open ? `${0.15 + i * 0.05}s` : "0s" }}
              className={cx(
                "flex items-baseline gap-4 border-b border-[#222] py-2.5 font-head text-[clamp(36px,10vw,56px)] leading-[1.1] tracking-[-0.03em] transition-[transform,opacity] duration-700 ease-out-expo",
                open ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0",
              )}
            >
              <small className="font-mono text-xs text-[#777]">0{i + 1}</small>
              <span>{n.label}</span>
            </a>
          ))}
        </nav>
        <div className="flex flex-col gap-1.5 text-[15px] text-[#aaa]">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.phoneHref}>{site.phone}</a>
        </div>
      </div>
    </>
  );
}
