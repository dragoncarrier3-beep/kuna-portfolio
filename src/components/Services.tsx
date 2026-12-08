"use client";

import { useRef } from "react";
import { services } from "@/data/content";
import { SectionHead } from "./Sections";
import { Icon } from "./Icon";

/** Dark grid; card borders light up around the pointer. */
export default function Services() {
  const grid = useRef<HTMLDivElement>(null);
  const move = (e: React.MouseEvent) => {
    grid.current?.querySelectorAll<HTMLElement>("[data-svc]").forEach((c) => {
      const r = c.getBoundingClientRect();
      c.style.setProperty("--mx", `${e.clientX - r.left}px`);
      c.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  };
  const leave = () => grid.current?.querySelectorAll<HTMLElement>("[data-svc]").forEach((c) => { c.style.setProperty("--mx", "-500px"); c.style.setProperty("--my", "-500px"); });

  return (
    <section id="services" data-theme="dark" className="bg-ink py-24 text-white md:py-32">
      <div className="wrap">
        <SectionHead title="What I build" note="MVP → Launch → Scale" dark />
        <div ref={grid} onMouseMove={move} onMouseLeave={leave} className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <div key={s.title} data-svc className="glow-border group relative isolate overflow-hidden rounded-[20px] bg-[#0f0f0f] px-[26px] pt-[30px] pb-[34px]">
              <span className="absolute top-[26px] right-6 font-mono text-[11px] text-[#555]">0{i + 1}</span>
              <span className="grid size-[54px] place-items-center rounded-full border border-[#333] transition-[background-color,color,border-color,rotate,scale] duration-500 ease-out-expo group-hover:-rotate-10 group-hover:scale-106 group-hover:border-white group-hover:bg-white group-hover:text-ink">
                <Icon name={s.icon} className="size-6" strokeWidth={1.75} />
              </span>
              <h3 className="mt-7 mb-2.5 text-[22px] tracking-[-0.015em]">{s.title}</h3>
              <p className="text-[15px] text-[#a9a9a9]">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
