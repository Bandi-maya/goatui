"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { NavLink } from "../lib/nav-link";
import { useControllable } from "../lib/use-controllable";
import type { NavItem } from "./nav-types";

export interface TickerStripNavbarProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "defaultValue"> {
  brand: React.ReactNode;
  items: readonly NavItem[];
  /** Messages that scroll across the strip. */
  ticker: readonly string[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  /** Seconds for one full loop. */
  duration?: number;
}

/** Navbar topped by a marquee of announcements. The marquee pauses on hover or focus and stands still with reduced motion. */
const TickerStripNavbar = React.forwardRef<HTMLElement, TickerStripNavbarProps>(({ brand, items, ticker, value, defaultValue, onValueChange, duration = 24, className, ...props }, ref) => {
  const reduce = useReducedMotion();
  const [cur, setCur] = useControllable(value, defaultValue ?? items[0]?.id ?? "", onValueChange);
  const [paused, setPaused] = React.useState(false);
  const row = ticker.map((t, i) => (
    <span key={i} className="flex shrink-0 items-center gap-6 pr-6">
      <span>{t}</span>
      <span aria-hidden className="h-1 w-1 rounded-full bg-primary-foreground/60" />
    </span>
  ));
  return (
    <header ref={ref as React.Ref<HTMLElement>} className={cn("w-full border-b border-border bg-background", className)} {...props}>
      <div className="overflow-hidden bg-primary py-1.5 text-xs text-primary-foreground" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)} tabIndex={0} role="marquee" aria-label="Announcements">
        {reduce ? (
          <div className="flex justify-center px-4">{ticker[0]}</div>
        ) : (
          <motion.div className="flex w-max" animate={paused ? undefined : { x: ["0%", "-50%"] }} transition={{ duration, ease: "linear", repeat: Infinity }}>
            <div className="flex">{row}</div>
            <div className="flex" aria-hidden>{row}</div>
          </motion.div>
        )}
      </div>
      <nav aria-label="Primary" className="flex h-14 items-center gap-6 px-4">
        <span className="font-semibold text-foreground">{brand}</span>
        <ul className="flex items-center gap-1 overflow-x-auto">
          {items.map((it) => (
            <li key={it.id} className="shrink-0">
              <NavLink item={it} active={it.id === cur} onSelect={setCur} className={cn("flex h-11 items-center rounded-md px-3 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", it.id === cur ? "font-medium text-foreground" : "text-muted-foreground hover:text-foreground")} />
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
});
TickerStripNavbar.displayName = "TickerStripNavbar";

export { TickerStripNavbar };
