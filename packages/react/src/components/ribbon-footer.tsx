"use client";

import * as React from "react";
import { motion, useAnimationFrame, useMotionValue } from "framer-motion";
import { IconArrowUpRight, useMotionOk, type FooterLink } from "../lib/sections";
import { cn } from "../lib/utils";

export interface RibbonFooterProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  heading?: string;
  links?: FooterLink[];
  fine?: string;
}

/** Infinite link ribbon that eases to a stop when you reach for it. */
const RibbonFooter = React.forwardRef<HTMLElement, RibbonFooterProps>(
  ({ className, "aria-label": ariaLabel, heading, links = [], fine, ...props }, ref) => {
    const ok = useMotionOk();
    const x = useMotionValue(0);
    const speed = React.useRef(0.06);
    const target = React.useRef(0.06);
    const half = React.useRef<HTMLUListElement | null>(null);
    useAnimationFrame((_, dt) => {
      if (!ok) return;
      speed.current += (target.current - speed.current) * Math.min(1, dt / 120);
      const w = half.current?.scrollWidth ?? 0;
      let nx = x.get() - speed.current * dt;
      if (w && nx <= -w) nx += w;
      x.set(nx);
    });
    const slow = () => {
      target.current = 0;
    };
    const go = () => {
      target.current = 0.06;
    };
    const row = (dup: boolean) => (
      <ul key={dup ? "dup" : "main"} ref={dup ? undefined : half} aria-hidden={dup || undefined} className="flex shrink-0 items-center">
        {links.map((l) => (
          <li key={`${dup ? "d" : "m"}-${l.label}`}>
            <a
              href={l.href ?? "#"}
              tabIndex={dup ? -1 : 0}
              className="flex min-h-11 items-center gap-1 whitespace-nowrap px-5 text-lg font-semibold text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {l.label}
              <IconArrowUpRight size={20} />
            </a>
          </li>
        ))}
      </ul>
    );
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-5xl px-4 pt-10 sm:px-6">
          {heading && <h2 className="text-balance text-xl font-semibold tracking-tight text-foreground sm:text-2xl">{heading}</h2>}
        </div>
        <div className="mt-6 overflow-hidden border-y border-border py-2" onMouseEnter={slow} onMouseLeave={go} onFocus={slow} onBlur={go}>
          {ok ? (
            <motion.div style={{ x }} className="flex">
              {row(false)}
              {row(true)}
            </motion.div>
          ) : (
            <div className="flex flex-wrap">{row(false)}</div>
          )}
        </div>
        {fine && <p className="mx-auto max-w-5xl px-4 pb-8 pt-6 text-xs tabular-nums text-muted-foreground sm:px-6">{fine}</p>}
      </section>
    );
  }
);
RibbonFooter.displayName = "RibbonFooter";

export { RibbonFooter };
