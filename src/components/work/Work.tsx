"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { Flip, gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { openLightbox } from "@/lib/lightbox";
import { onReady, prefersReducedMotion } from "@/lib/motion";
import { filters, projects, type Category, type Project } from "@/data/projects";
import { Button, Eyebrow, H2, cx } from "../ui";
import { KismatVisual, RavkVisual, SpecBrowser, VisualFrame, WdVisual, ZefyVisual, ZunaSlides } from "./visuals";

type FilterId = "all" | Category;

export default function Work() {
  const [filter, setFilter] = useState<FilterId>("all");
  const grid = useRef<HTMLDivElement>(null);
  const flipState = useRef<Flip.FlipState | null>(null);
  const revealed = useRef(false);

  const visible = (p: Project) => filter === "all" || p.categories.includes(filter);
  const count = (id: FilterId) => (id === "all" ? projects.length : projects.filter((p) => p.categories.includes(id)).length);

  const choose = (id: FilterId) => {
    if (id === filter) return;
    if (!prefersReducedMotion()) {
      const cards = gsap.utils.toArray<HTMLElement>("[data-card]", grid.current);
      gsap.set(cards, { autoAlpha: 1, y: 0 });
      revealed.current = true;
      flipState.current = Flip.getState(cards);
    }
    setFilter(id);
  };

  // animate the layout change after React re-renders
  useLayoutEffect(() => {
    if (!flipState.current) return;
    Flip.from(flipState.current, {
      duration: 0.7, ease: "expo.inOut", absolute: true, scale: true,
      onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, scale: 0.92 }, { autoAlpha: 1, scale: 1, duration: 0.55, delay: 0.15, ease: "expo.out" }),
      onLeave: (els) => gsap.to(els, { autoAlpha: 0, scale: 0.92, duration: 0.3 }),
    });
    flipState.current = null;
  }, [filter]);

  // scroll reveal for cards
  useGSAP(() => {
    if (prefersReducedMotion()) return;
    const cards = gsap.utils.toArray<HTMLElement>("[data-card]");
    gsap.set(cards, { y: 50, autoAlpha: 0 });
    let triggers: ScrollTrigger[] = [];
    const off = onReady(() => {
      triggers = ScrollTrigger.batch(cards, {
        start: "top 97%", once: true,
        onEnter: (batch) => { if (!revealed.current) gsap.to(batch, { y: 0, autoAlpha: 1, duration: 0.75, stagger: 0.06, ease: "expo.out", overwrite: true }); },
      });
    });
    return () => { off(); triggers.forEach((t) => t.kill()); };
  }, { scope: grid });

  return (
    <section id="work" className="relative py-24 md:py-32">
      <div className="wrap">
        <div className="mb-11 flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow reveal>Selected work · 2024 — 2026</Eyebrow>
            <H2 className="mt-3.5">Apps I’ve shipped</H2>
          </div>
          <div className="flex flex-wrap gap-2" aria-label="Filter projects">
            {filters.map((f) => (
              <button
                key={f.id}
                data-chip
                aria-pressed={filter === f.id}
                onClick={() => choose(f.id)}
                className={cx(
                  "relative isolate h-10 overflow-hidden rounded-full border-[1.5px] border-ink px-4 text-sm font-medium transition-colors duration-300",
                  "before:absolute before:inset-0 before:-z-10 before:rounded-[inherit] before:bg-ink before:transition-transform before:duration-500 before:ease-swift",
                  filter === f.id ? "text-white before:scale-100" : "before:scale-0 hover:text-white hover:before:scale-100 [.has-cursor_&]:hover:text-ink [.has-cursor_&]:hover:before:scale-0",
                )}
              >
                {f.label} <sup className="ml-0.5 font-mono text-[9px] opacity-60">{count(f.id)}</sup>
              </button>
            ))}
          </div>
        </div>

        <div ref={grid} className="grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} p={p} index={i} hidden={!visible(p)} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ p, index, hidden }: { p: Project; index: number; hidden: boolean }) {
  const num = String(index + 1).padStart(2, "0");
  const site = p.links[0]?.href;
  const body = (
    <div className={cx("flex flex-1 flex-col", p.wide ? "p-6 sm:p-[38px]" : "px-5 pt-[22px] pb-6 sm:px-7 sm:pt-[26px] sm:pb-7")}>
      {p.wide ? (
        <Eyebrow>{p.meta}</Eyebrow>
      ) : (
        <div className="flex justify-between gap-2.5 font-mono text-[10.5px] leading-none tracking-[0.06em] text-mute uppercase">
          <span>{p.meta}</span><span>{p.platforms}</span>
        </div>
      )}
      <h3 className={cx("tracking-[-0.025em]", p.wide ? "mt-3.5 mb-3 text-[clamp(36px,4vw,50px)] leading-[1.05]" : "mt-1.5 mb-3 text-[30px] leading-[1.1]")}>{p.name}</h3>
      <p className="text-[15.5px] text-[#3d3d3d]">{p.description}</p>
      <ul className="mt-[18px] mb-6 flex flex-wrap gap-2">
        {p.tags.map((t) => <li key={t} className="rounded-full bg-soft px-3 py-1.5 text-[12.5px] font-medium transition-colors group-hover/card:bg-[#ebebeb]">{t}</li>)}
      </ul>
      <div data-links className="mt-auto flex flex-wrap gap-2.5">
        {p.links.map((l) => <Button key={l.label} href={l.href} variant="line" size="sm" icon="arrowUR">{l.label}</Button>)}
        {p.gallery && (
          <Button variant="dark" size="sm" icon="expand" onClick={() => openLightbox(p.gallery!, 0)}>View screens</Button>
        )}
      </div>
    </div>
  );

  const visual = (() => {
    switch (p.visual) {
      case "zefy": return <VisualFrame num={num} href={site} className="bg-ink"><ZefyVisual /></VisualFrame>;
      case "kismat": return <VisualFrame num={num} href={site} className="bg-[#111]"><KismatVisual /></VisualFrame>;
      case "wd": return <VisualFrame num={num} href={site} className="bg-[radial-gradient(120%_90%_at_80%_0%,#4a0f1f_0%,#170509_45%,#0a0a0a_80%)]"><WdVisual /></VisualFrame>;
      case "ravk": return <VisualFrame num={num} href={site} className="bg-ink"><RavkVisual /></VisualFrame>;
      case "zunabet": return <ZunaSlides gallery={p.gallery!} />;
      case "spec": return <SpecBrowser gallery={p.gallery!} />;
    }
  })();

  return (
    <article
      data-card
      data-flip-id={p.id}
      className={cx(
        "group/card flex flex-col overflow-hidden rounded-3xl border-[1.5px] border-line bg-white transition-[border-color,box-shadow] duration-500 hover:border-ink hover:shadow-[0_30px_60px_-36px_rgba(0,0,0,.4)]",
        p.wide && "md:col-span-2 md:grid",
        p.wide && (p.reverse ? "md:grid-cols-[1.15fr_.85fr]" : "md:grid-cols-[.85fr_1.15fr]"),
        hidden && "hidden",
      )}
    >
      {p.wide && !p.reverse ? <>{body}{visual}</> : <>{visual}{body}</>}
    </article>
  );
}

