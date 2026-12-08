"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { hasFinePointer, onReady, prefersReducedMotion } from "@/lib/motion";
import { Icon } from "../Icon";
import { cx } from "../ui";

const A = "/assets/real";
const ZEFY_SCREENS = [
  { src: `${A}/zefy/screen-map.webp`, alt: "Zefy Teleport map", w: 540, h: 1168 },
  { src: `${A}/zefy/screen-profile.webp`, alt: "Zefy profile", w: 540, h: 1169 },
  { src: `${A}/zefy/screen-likes.webp`, alt: "Zefy likes", w: 390, h: 844 },
];
const SEATS = [
  { a: "a2", n: "Lina", talk: 0 }, { a: "f3", n: "Omar" }, { a: "a6", n: "Sara", talk: 0.5 }, { a: "f1", n: "Adam" },
  { a: "a7", n: "Maya", talk: 1 }, { a: "a10", n: "Yousef" }, { a: "", n: "Join" }, { a: "", n: "Join" },
];
const FEED = [["a7", "Maya sent Rose ×10"], ["f3", "Omar sent Rocket ×3"], ["a2", "Lina joined the mic"], ["a10", "Yousef is now VIP 3"], ["a6", "Sara sent Crown ×1"], ["f1", "Adam followed the host"], ["a4", "Noor sent Heart ×99"]];

const phone = "relative h-[474px] w-[254px] animate-float rounded-[40px] border-4 border-ink bg-white p-[11px] shadow-[0_40px_70px_-35px_rgba(0,0,0,.45)] before:absolute before:top-4 before:left-1/2 before:z-10 before:-ml-[33px] before:h-[18px] before:w-[66px] before:rounded-xl before:bg-ink";
const screen = "relative flex h-full flex-col overflow-hidden rounded-[28px]";

export default function PhoneStage() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current!;
    const reduce = prefersReducedMotion();
    const q = <T extends Element = HTMLElement>(s: string) => el.querySelector<T>(s)!;
    const qa = <T extends Element = HTMLElement>(s: string) => [...el.querySelectorAll<T>(s)];
    let visible = true;
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; });
    io.observe(el);

    /* --- mouse parallax per layer --- */
    const cleanups: (() => void)[] = [];
    if (hasFinePointer() && !reduce) {
      const hero = el.closest("section")!;
      const layers = qa("[data-depth]").map((n) => ({
        x: gsap.quickTo(n, "x", { duration: 1.3, ease: "power3" }),
        y: gsap.quickTo(n, "y", { duration: 1.3, ease: "power3" }),
        d: Number((n as HTMLElement).dataset.depth),
      }));
      const move = (e: MouseEvent) => {
        const nx = e.clientX / innerWidth - 0.5, ny = e.clientY / innerHeight - 0.5;
        layers.forEach((l) => { l.x(nx * l.d); l.y(ny * l.d); });
      };
      const leave = () => layers.forEach((l) => { l.x(0); l.y(0); });
      hero.addEventListener("mousemove", move);
      hero.addEventListener("mouseleave", leave);
      cleanups.push(() => { hero.removeEventListener("mousemove", move); hero.removeEventListener("mouseleave", leave); });
    }
    if (reduce) return () => { io.disconnect(); cleanups.forEach((f) => f()); };

    /* --- chat: Portuguese message is auto-translated --- */
    const [m1, tr, m2, ty, m3, vc] = [1, 2, 3, 4, 5, 6].map((n) => q(`[data-c="${n}"]`));
    const all = [m1, tr, m2, ty, m3, vc];
    const pt = m1.textContent!, en = m2.textContent!, trText = tr.textContent!;
    const chat = gsap.timeline({ repeat: -1, repeatDelay: 0.3, paused: true });
    chat.set(all, { autoAlpha: 0, y: 10, scale: 1 })
      .call(() => { m2.textContent = pt; tr.textContent = ""; })
      .to(m1, { autoAlpha: 1, y: 0, duration: 0.5, ease: "back.out(2)" }, 0.4)
      .set(tr, { autoAlpha: 1, y: 0 }, 1)
      .to(tr, { duration: 0.7, scrambleText: { text: "TRANSLATING…", chars: "upperCase", speed: 0.7 } }, 1)
      .fromTo(m2, { autoAlpha: 0, y: 10, scale: 0.92 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.45, ease: "back.out(2)", immediateRender: false }, 1.5)
      .to(m2, { duration: 1.3, scrambleText: { text: en, chars: "lowerCase", speed: 0.5, revealDelay: 0.25 } }, 1.7)
      .to(tr, { duration: 0.6, scrambleText: { text: trText, chars: "upperCase", speed: 0.7 } }, 2.6)
      .to(ty, { autoAlpha: 1, y: 0, duration: 0.3 }, 3.5)
      .to(ty, { autoAlpha: 0, duration: 0.2 }, 4.9)
      .to(m3, { autoAlpha: 1, y: 0, duration: 0.5, ease: "back.out(2)" }, 5)
      .to(vc, { autoAlpha: 1, y: 0, duration: 0.5, ease: "back.out(2)" }, 5.7)
      .to(vc, { scale: 1.07, yoyo: true, repeat: 3, duration: 0.3, ease: "sine.inOut" }, 6.3)
      .to(all, { autoAlpha: 0, y: -8, duration: 0.45, stagger: 0.04 }, 9.4);

    /* --- Zefy screens carousel --- */
    const screens = qa<HTMLImageElement>("[data-screen]");
    let si = 0;
    const nextScreen = () => { screens[si].dataset.on = "false"; si = (si + 1) % screens.length; screens[si].dataset.on = "true"; };

    /* --- WD Live room --- */
    const feed = q("[data-feed]"), gift = q("[data-gift]"), red = q("[data-red]"), blue = q("[data-blue]"), time = q("[data-time]");
    const pkBar = gsap.to(q("[data-pkbar]"), { width: () => `${gsap.utils.random(42, 68)}%`, duration: 1.4, ease: "sine.inOut", repeat: -1, repeatRefresh: true });
    let k = 0, r = 6.2, b = 4.8, secs = 192;
    const tickTime = () => { secs = secs <= 0 ? 192 : secs - 1; time.textContent = `0${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}`; };
    const push = () => {
      const [av, txt] = FEED[k++ % FEED.length];
      const item = document.createElement("div");
      item.className = feedItem;
      item.innerHTML = `<img loading="lazy" src="${A}/wd/${av}.webp" alt="" class="size-4 rounded-full object-cover">`;
      item.appendChild(document.createTextNode(txt));
      feed.appendChild(item);
      gsap.from(item, { y: 24, autoAlpha: 0, duration: 0.5, ease: "back.out(1.6)" });
      while (feed.children.length > 4) feed.firstElementChild!.remove();
      r += Math.random() * 0.3; b += Math.random() * 0.25;
      red.textContent = `${r.toFixed(1)}K`; blue.textContent = `${b.toFixed(1)}K`;
    };
    const sendGift = () => gsap.timeline()
      .fromTo(gift, { y: 0, autoAlpha: 0, scale: 0.6 }, { y: -40, autoAlpha: 1, scale: 1, duration: 0.5, ease: "back.out(2)" })
      .to(gift, { y: -150, autoAlpha: 0, duration: 1.4, ease: "power1.in" }, "+=0.4");

    /* --- one ticker drives everything, only while visible --- */
    let t1 = 0, t2 = 0, t3 = 0, t4 = 0, started = false;
    const loop = (_t: number, dt: number) => {
      if (!started) return;
      if (!visible || document.hidden) { chat.pause(); pkBar.pause(); return; }
      if (chat.paused()) { chat.play(); pkBar.play(); }
      t1 += dt; t2 += dt; t3 += dt; t4 += dt;
      if (t1 > 1000) { t1 = 0; tickTime(); }
      if (t2 > 2300) { t2 = 0; push(); }
      if (t3 > 3900) { t3 = 0; sendGift(); }
      if (t4 > 3200) { t4 = 0; nextScreen(); }
    };
    gsap.ticker.add(loop);
    const off = onReady(() => { started = true; });

    return () => { off(); io.disconnect(); cleanups.forEach((f) => f()); gsap.ticker.remove(loop); chat.kill(); pkBar.kill(); };
  }, []);

  return (
    <div ref={root} aria-hidden="true" className="relative h-[580px] [contain:layout_style]">
      {/* Zefy — real app screens */}
      <div data-depth="18" className="intro-phone absolute top-[62px] left-0 will-change-transform [--d:80ms]">
        <div className={cx(phone, "rotate-[-9deg] [animation-delay:-2s]")}>
          <div className={cx(screen, "bg-white")}>
            {ZEFY_SCREENS.map((s, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={s.src} data-screen data-on={i === 0} src={s.src} alt={s.alt} width={s.w} height={s.h} {...(i === 0 ? { fetchPriority: "high" as const } : { loading: "lazy" as const })} decoding="async"
                className="absolute inset-0 size-full scale-[1.04] object-cover object-top opacity-0 transition-[opacity,transform] duration-[900ms,3400ms] data-[on=true]:scale-100 data-[on=true]:opacity-100" />
            ))}
          </div>
        </div>
      </div>

      {/* WD Live — voice room built from the app's assets */}
      <div data-depth="18" className="intro-phone absolute top-14 right-0 will-change-transform [--d:160ms]">
        <div className={cx(phone, "rotate-[9deg] bg-ink [animation-delay:-4.5s] before:bg-black")}>
          <div className={cx(screen, "bg-[#3a0d18] text-white")}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img fetchPriority="low" decoding="async" src={`${A}/wd/room-bg.webp`} alt="" className="absolute inset-0 size-full object-cover" />
            <div className="relative flex items-center gap-2 px-3 pt-[42px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img fetchPriority="low" decoding="async" src={`${A}/wd/a3.webp`} alt="" className="size-8 rounded-full border-[1.5px] border-gold object-cover" />
              <div>
                <b className="block font-head text-[13px] leading-tight">Late Night Talk</b>
                <small className="flex items-center gap-1.5 text-[9.5px] text-[#f0d9df]"><span className="size-1.5 animate-blink rounded-full bg-white" />128 listening</small>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img fetchPriority="low" decoding="async" src={`${A}/wd/icon.webp`} alt="WD Live" className="ml-auto size-7 rounded-lg" />
            </div>
            <div className="relative grid grid-cols-4 gap-x-1.5 gap-y-2.5 px-2.5 pt-4 pb-2">
              {SEATS.map((s, i) => (
                <span key={i} className={cx("flex flex-col items-center gap-1", s.talk !== undefined && "talking")}
                  style={s.talk !== undefined ? ({ "--talk": "#f0c66b", "--talk-delay": `${s.talk}s` } as React.CSSProperties) : undefined}>
                  {s.a ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img fetchPriority="low" decoding="async" src={`${A}/wd/${s.a}.webp`} alt="" className="size-[42px] rounded-full border-2 border-gold/85 object-cover" />
                  ) : (
                    <i className="block size-[42px] rounded-full border-[1.5px] border-dashed border-white/40 bg-white/8" />
                  )}
                  <em className="text-[8.5px] not-italic text-[#f3dfe5]">{s.n}</em>
                </span>
              ))}
            </div>
            <div className="relative mx-3 flex justify-between font-mono text-[9px] leading-none text-[#cfcfcf]">
              <span>RED <b data-red className="font-medium text-white">6.2K</b></span>
              <span>PK <b data-time className="font-medium text-white">03:12</b></span>
              <span>BLUE <b data-blue className="font-medium text-white">4.8K</b></span>
            </div>
            <div className="relative mx-3 mt-2 mb-3 h-[5px] overflow-hidden rounded bg-white/20">
              <i data-pkbar className="block h-full w-[56%] rounded bg-gradient-to-r from-[#ff5a6e] to-gold" />
            </div>
            <div data-feed className="relative mx-3 flex h-[70px] flex-col justify-end gap-[7px] overflow-hidden">
              {FEED.slice(1, 3).map(([a, t]) => (
                <div key={t} className={feedItem}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img fetchPriority="low" decoding="async" src={`${A}/wd/${a}.webp`} alt="" className="size-4 rounded-full object-cover" />{t}
                </div>
              ))}
            </div>
            <div data-gift className="absolute right-[22px] bottom-[70px] z-10 flex items-center gap-1 rounded-full bg-white px-2 py-1.5 font-mono text-[11px] font-semibold text-ink opacity-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img fetchPriority="low" decoding="async" src={`${A}/wd/coin.webp`} alt="" className="size-3.5" />×3
            </div>
            <div className="relative mt-auto flex items-center gap-2 px-3 pb-3.5">
              <span className="flex h-8 flex-1 items-center rounded-full bg-white/14 px-3 text-[10px] text-[#f0d9df]">Say something…</span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img fetchPriority="low" decoding="async" src={`${A}/wd/coin.webp`} alt="" className="size-8" />
            </div>
          </div>
        </div>
      </div>

      {/* Chat — real Zefy profile + live translation */}
      <div data-depth="30" className="intro-phone absolute top-1.5 left-1/2 z-[3] -ml-[127px] will-change-transform">
        <div className={phone}>
          <div className={cx(screen, "px-[15px] pt-[38px] pb-[15px]")}>
            <div className="flex items-center gap-2.5 border-b border-line pb-3">
              <span className="relative size-9 shrink-0 rounded-full bg-[#ddd] after:absolute after:-right-px after:-bottom-px after:size-2.5 after:rounded-full after:border-2 after:border-white after:bg-ink">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img fetchPriority="low" decoding="async" src={`${A}/zefy/ava-miguel.webp`} alt="" className="size-full rounded-full object-cover" />
              </span>
              <div>
                <b className="block font-head text-sm font-semibold">Miguel</b>
                <small className="text-[10.5px] text-mute">Online · Lisbon</small>
              </div>
              <Icon name="video" className="ml-auto size-4" />
            </div>
            <div className="flex flex-col gap-2 pt-3.5">
              <div data-c="1" className={cx(msg, "self-start rounded-bl bg-soft")}>Olá! O que fazes este fim de semana?</div>
              <span data-c="2" className="min-h-[9px] font-mono text-[8.5px] leading-none tracking-[0.04em] text-mute">AUTO-TRANSLATED · PT → EN</span>
              <div data-c="3" className={cx(msg, "self-start rounded-bl border-[1.5px] border-ink bg-white")}>Hi! What are you up to this weekend?</div>
              <div className="grid items-end justify-items-end [&>*]:[grid-area:1/1]">
                <div data-c="4" className="flex w-max gap-1 rounded-2xl bg-ink px-3 py-2.5">
                  {[0, 0.18, 0.36].map((d) => <i key={d} className="size-1.5 animate-blink rounded-full bg-white" style={{ animationDelay: `${d}s` }} />)}
                </div>
                <div data-c="5" className={cx(msg, "rounded-br bg-ink text-white")}>Exploring the old town. Video call later?</div>
              </div>
              <span data-c="6" className="mt-1 inline-flex items-center gap-1.5 self-center rounded-full border-[1.5px] border-ink px-3 py-[7px] text-[11.5px] font-semibold">
                <Icon name="video" className="size-[13px]" />Start video call
              </span>
            </div>
            <div className="mt-auto flex items-center gap-2">
              <span className="flex-1 rounded-full bg-soft px-3 py-[9px] text-[11.5px] text-[#8a8a8a]">Message…</span>
              <i className="grid size-8 place-items-center rounded-full bg-ink text-white"><Icon name="arrowR" className="size-3.5" /></i>
            </div>
          </div>
        </div>
      </div>

      {/* Glass chips with real faces */}
      <Chip depth={44} className="top-6 -left-[18px] [--d:0s] [--fd:-1s]" title="Selfie verified" sub="Kismat · liveness 0.98">
        <span className="relative size-[34px] shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img fetchPriority="low" decoding="async" src={`${A}/kismat/ava-asian.webp`} alt="" className="size-full rounded-full border-[1.5px] border-white object-cover" />
          <i className="absolute -right-[3px] -bottom-[3px] grid size-4 place-items-center rounded-full border-[1.5px] border-white bg-ink text-white"><Icon name="check" className="size-[9px]" strokeWidth={3} /></i>
        </span>
      </Chip>
      <Chip depth={52} className="bottom-24 left-1 [--d:80ms] [--fd:-3s]" title="It’s a match" sub="Emma & Hugo · 92%">
        <span className="flex shrink-0">
          {["emma", "hugo"].map((n, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={n} fetchPriority="low" decoding="async" src={`${A}/zefy/ava-${n}.webp`} alt="" className={cx("size-8 rounded-full border-2 border-white object-cover", i && "-ml-[11px]")} />
          ))}
        </span>
      </Chip>
      <Chip depth={40} className="top-3 -right-3.5 [--d:160ms] [--fd:-2s]" title="PT → EN" sub="Translated in real time">
        <span className="grid size-8 shrink-0 place-items-center rounded-full border-[1.5px] border-ink bg-white/70"><Icon name="globe" className="size-3.5" /></span>
      </Chip>
      <Chip depth={58} className="-right-1.5 bottom-[120px] [--d:240ms] [--fd:-4s]" title="Rocket ×3" sub="+3,000 coins">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img fetchPriority="low" decoding="async" src={`${A}/wd/coin.webp`} alt="" className="size-8 shrink-0" />
      </Chip>

      <span className="intro-in absolute bottom-5 left-1/2 z-[6] -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-4 py-[11px] font-mono text-[11.5px] leading-none text-white">
        Zefy · Kismat · WD Live — real screens from my apps
      </span>
    </div>
  );
}

const msg = "max-w-[88%] rounded-[14px] px-3 py-2.5 text-[12.5px] leading-[1.4] [overflow-wrap:anywhere]";
const feedItem = "flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[10px] bg-black/40 px-2.5 py-2 text-[11px]";

function Chip({ depth, className, title, sub, children }: { depth: number; className: string; title: string; sub: string; children: React.ReactNode }) {
  return (
    <div data-depth={depth} className={cx("glass intro-chip absolute z-[5] flex items-center gap-2.5 whitespace-nowrap rounded-[18px] py-[9px] pr-3.5 pl-[9px]", className)}>
      {children}
      <span>
        <b className="block font-head text-[13px] leading-tight font-semibold">{title}</b>
        <small className="block text-[11px] leading-snug text-[#3c3c3c]">{sub}</small>
      </span>
    </div>
  );
}
