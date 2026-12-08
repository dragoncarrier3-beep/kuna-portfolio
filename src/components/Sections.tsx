import { manifesto, reasons, stack } from "@/data/content";
import { Eyebrow, H2 } from "./ui";
import { Icon } from "./Icon";

/** Static sections (server components). Motion is added by <Interactions/> via data attributes. */

export function ManifestoWhy() {
  return (
    <section className="relative py-24 md:py-[104px]">
      <div className="wrap">
        <p data-manifesto className="mb-20 max-w-[24ch] font-head text-[clamp(28px,3.7vw,50px)] leading-[1.16] tracking-[-0.03em] md:mb-[120px]">
          {manifesto}
        </p>
        <H2 size="md" className="max-w-[18ch]">Why clients hire me for social apps</H2>
        <div className="mt-[52px] grid gap-7 md:grid-cols-3 md:gap-8">
          {reasons.map((r) => (
            <div key={r.title} data-reveal className="group relative pt-7">
              <span data-line className="absolute inset-x-0 top-0 h-[1.5px] origin-left bg-ink" />
              <Icon name={r.icon} className="size-6 duration-500 ease-out-expo group-hover:scale-115 group-hover:-rotate-12" strokeWidth={1.75} />
              <h3 className="mt-[22px] mb-2.5 text-xl tracking-[-0.015em]">{r.title}</h3>
              <p className="text-[15px] text-mute">{r.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Stack() {
  return (
    <section className="bg-soft py-24">
      <div className="wrap grid gap-8 lg:grid-cols-[.8fr_1.6fr] lg:gap-12">
        <div>
          <H2 size="sm">Tech stack</H2>
          <p data-reveal className="mt-3.5 max-w-[42ch] text-mute">Battle-tested tools for real-time, mobile-first products.</p>
        </div>
        <dl data-stack className="flex flex-col gap-3.5">
          {stack.map((g) => (
            <div key={g.group} className="grid gap-2 sm:grid-cols-[120px_1fr] sm:items-center sm:gap-4">
              <dt className="eyebrow text-mute">{g.group}</dt>
              <dd className="flex flex-wrap gap-2">
                {g.items.map((t) => (
                  <span key={t} className={g.dark
                    ? "rounded-full border border-ink bg-ink px-[15px] py-2 text-[13.5px] font-medium text-white transition-[background-color,color,translate] duration-300 hover:-translate-y-[3px] hover:bg-white hover:text-ink"
                    : "rounded-full border border-line bg-white px-[15px] py-2 text-[13.5px] font-medium transition-[background-color,color,border-color,translate] duration-300 hover:-translate-y-[3px] hover:border-ink hover:bg-ink hover:text-white"}>{t}</span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function SectionHead({ title, note, dark, id }: { title: string; note: string; dark?: boolean; id?: string }) {
  return (
    <div id={id} className={dark ? "mb-10 flex flex-wrap items-end justify-between gap-6 border-b border-[#262626] pb-8" : "flex flex-wrap items-end justify-between gap-6"}>
      <H2>{title}</H2>
      <Eyebrow dim={dark} reveal>{note}</Eyebrow>
    </div>
  );
}
