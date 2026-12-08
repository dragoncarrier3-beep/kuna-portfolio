import type { ReactNode, ComponentProps } from "react";
import { Icon, type IconName } from "./Icon";

const cx = (...c: (string | number | false | null | undefined)[]) => c.filter((v) => typeof v === "string" && v).join(" ");
export { cx };

const base =
  "relative isolate inline-flex items-center gap-2 overflow-hidden rounded-full font-semibold whitespace-nowrap " +
  "transition-[color,border-color,background-color] duration-300 ease-swift " +
  "before:absolute before:-inset-px before:-z-10 before:rounded-[inherit] before:translate-y-[102%] " +
  "before:transition-transform before:duration-500 before:ease-swift hover:before:translate-y-0 " +
  "hover:[&>svg:last-child]:translate-x-0.5 hover:[&>svg:last-child]:-translate-y-0.5";

const sizes = { sm: "h-10 px-4 text-sm", md: "h-12 px-[22px] text-[15px]", lg: "h-14 px-[26px] text-base" };
const variants = {
  dark: "bg-ink text-white before:bg-[#333]",
  line: "border-[1.5px] border-ink bg-white text-ink before:bg-ink hover:text-white",
  light: "bg-white text-ink before:bg-[#d8d8d8]",
  ghost: "border-[1.5px] border-[#3a3a3a] text-white before:bg-white hover:text-ink hover:border-white",
};

type BtnProps = {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  icon?: IconName;
  iconLeft?: IconName;
  magnetic?: boolean;
  children: ReactNode;
  className?: string;
};

export function Button({ variant = "dark", size = "md", icon, iconLeft, magnetic, children, className, ...rest }:
  BtnProps & (Omit<ComponentProps<"a">, "children"> | Omit<ComponentProps<"button">, "children">)) {
  const cls = cx(base, sizes[size], variants[variant], className);
  const inner = (
    <>
      {iconLeft && <Icon name={iconLeft} className="size-[15px]" />}
      {children}
      {icon && <Icon name={icon} className="size-[15px]" />}
    </>
  );
  const mag = magnetic ? { "data-magnetic": "" } : {};
  if ("href" in rest && rest.href) {
    const external = /^https?:/.test(rest.href);
    return (
      <a className={cls} {...mag} {...(external ? { target: "_blank", rel: "noopener" } : {})} {...(rest as ComponentProps<"a">)}>
        {inner}
      </a>
    );
  }
  return (
    <button type="button" className={cls} {...mag} {...(rest as ComponentProps<"button">)}>
      {inner}
    </button>
  );
}

export function Eyebrow({ children, dim, className, reveal }: { children: ReactNode; dim?: boolean; className?: string; reveal?: boolean }) {
  return (
    <span className={cx("eyebrow inline-block", dim ? "text-mute-d" : "text-mute", className)} {...(reveal ? { "data-reveal": "" } : {})}>
      {children}
    </span>
  );
}

/** Large section heading; `data-split` gets the line-by-line reveal. */
export function H2({ children, size = "xl", className, chars }: { children: ReactNode; size?: "xl" | "md" | "sm"; className?: string; chars?: boolean }) {
  const s = {
    xl: "text-[clamp(40px,6vw,76px)] leading-[1.02] tracking-[-0.04em]",
    md: "text-[clamp(34px,4.4vw,54px)] leading-[1.06] tracking-[-0.035em]",
    sm: "text-[clamp(30px,3.4vw,42px)] leading-[1.1] tracking-[-0.03em]",
  }[size];
  return <h2 className={cx(s, className)} data-split={chars ? "chars" : ""}>{children}</h2>;
}
