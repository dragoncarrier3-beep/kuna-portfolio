"use client";

import { useState } from "react";
import { faq } from "@/data/content";
import { H2, cx } from "./ui";
import { ScrollTrigger } from "@/lib/gsap";

export default function Faq() {
  const [open, setOpen] = useState(0);
  const toggle = (i: number) => {
    setOpen((v) => (v === i ? -1 : i));
    setTimeout(() => ScrollTrigger.refresh(), 560);
  };

  return (
    <section id="faq" className="relative py-24 md:py-[104px]">
      <div className="wrap grid items-start gap-9 lg:grid-cols-[.75fr_1.25fr] lg:gap-16">
        <div className="lg:sticky lg:top-[130px]">
          <H2>FAQ</H2>
          <p data-reveal className="mt-3.5 max-w-[42ch] text-mute">Quick answers before we talk. Anything else — just message me.</p>
        </div>
        <div className="border-t-[1.5px] border-ink">
          {faq.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} data-reveal className="border-b border-line">
                <button
                  aria-expanded={isOpen}
                  onClick={() => toggle(i)}
                  className="flex w-full items-center justify-between gap-4 py-[26px] text-left font-head text-[17px] leading-tight tracking-[-0.01em] transition-[padding] duration-400 ease-swift hover:pl-2.5 sm:text-[19px]"
                >
                  {f.q}
                  <span className={cx(
                    "relative size-[30px] shrink-0 rounded-full border-[1.5px] border-ink transition-[background-color,rotate] duration-500 ease-swift",
                    "before:absolute before:inset-x-2 before:top-1/2 before:-mt-[0.75px] before:h-[1.5px] before:transition-colors",
                    "after:absolute after:inset-x-2 after:top-1/2 after:-mt-[0.75px] after:h-[1.5px] after:transition-[rotate,background-color] after:duration-400",
                    isOpen ? "rotate-180 bg-ink before:bg-white after:rotate-0 after:bg-white" : "before:bg-ink after:rotate-90 after:bg-ink",
                  )} />
                </button>
                <div className={cx("grid transition-[grid-template-rows] duration-500 ease-swift", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                  <div className="overflow-hidden">
                    <p className="max-w-[64ch] pr-10 pb-[26px] text-mute">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
