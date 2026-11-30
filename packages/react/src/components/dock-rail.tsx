"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import type { DockItem } from "./dock-types";

export interface DockRailProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  items: readonly DockItem[];
  onSelect?: (id: string) => void;
  value?: string;
  /** Side the labels pop out on. */
  side?: "left" | "right";
}

/** Vertical dock. Each launcher shows its label in a tooltip that springs out on hover or focus. */
const DockRail = React.forwardRef<HTMLDivElement, DockRailProps>(({ items, onSelect, value, side = "right", className, ...props }, ref) => {
  const reduce = useReducedMotion();
  const [tip, setTip] = React.useState<string | null>(null);
  return (
    <div ref={ref} role="toolbar" aria-orientation="vertical" aria-label="Dock" className={cn("inline-flex flex-col gap-1.5 rounded-2xl border border-border bg-card p-1.5", className)} {...props}>
      {items.map((it) => (
        <div key={it.id} className="relative" onMouseEnter={() => setTip(it.id)} onMouseLeave={() => setTip(null)}>
          <button type="button" disabled={it.disabled} aria-label={it.label} aria-pressed={value !== undefined ? value === it.id : undefined} onFocus={() => setTip(it.id)} onBlur={() => setTip(null)} onClick={() => onSelect?.(it.id)} className={cn("relative flex h-11 w-11 items-center justify-center rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50 [&>svg]:h-5 [&>svg]:w-5", value === it.id ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted")}>
            {it.icon}
            {it.badge != null && <span className="absolute -right-0.5 -top-0.5 rounded-full bg-primary px-1 text-[10px] tabular-nums text-primary-foreground ring-2 ring-card">{it.badge}</span>}
          </button>
          <AnimatePresence>
            {tip === it.id && (
              <motion.span
                role="tooltip"
                initial={reduce ? false : { opacity: 0, x: side === "right" ? -6 : 6, scale: 0.96 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 520, damping: 32 }}
                className={cn("pointer-events-none absolute top-1/2 z-10 -translate-y-1/2 whitespace-nowrap rounded-md bg-foreground px-2 py-1 text-xs text-background", side === "right" ? "left-full ml-2" : "right-full mr-2")}
              >
                {it.label}
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
});
DockRail.displayName = "DockRail";

export { DockRail };
