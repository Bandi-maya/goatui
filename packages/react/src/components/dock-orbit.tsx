"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { PlusIcon } from "../lib/nav-icons";
import type { DockItem } from "./dock-types";

export interface DockOrbitProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  items: readonly DockItem[];
  onSelect?: (id: string) => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Arc radius in px. */
  radius?: number;
}

/** Round trigger that fans its items out along an arc. Esc or a second press folds them back. */
const DockOrbit = React.forwardRef<HTMLDivElement, DockOrbitProps>(({ items, onSelect, open, defaultOpen = false, onOpenChange, radius = 88, className, ...props }, ref) => {
  const reduce = useReducedMotion();
  const [inner, setInner] = React.useState(defaultOpen);
  const isOpen = open ?? inner;
  const set = (v: boolean) => { if (open === undefined) setInner(v); onOpenChange?.(v); };
  const n = items.length;
  return (
    <div ref={ref} onKeyDown={(e) => e.key === "Escape" && set(false)} className={cn("relative mx-auto h-14 w-14", className)} {...props}>
      {items.map((it, i) => {
        const a = Math.PI - (n === 1 ? Math.PI / 2 : (i / (n - 1)) * Math.PI);
        return (
          <motion.button
            key={it.id}
            type="button"
            aria-label={it.label}
            title={it.label}
            tabIndex={isOpen ? 0 : -1}
            disabled={it.disabled}
            initial={false}
            animate={isOpen ? { x: Math.cos(a) * radius, y: -Math.sin(a) * radius, opacity: 1, scale: 1 } : { x: 0, y: 0, opacity: 0, scale: 0.4 }}
            transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 28, delay: isOpen ? i * 0.03 : 0 }}
            style={{ pointerEvents: isOpen ? "auto" : "none" }}
            onClick={() => { onSelect?.(it.id); set(false); }}
            className="absolute left-1/2 top-1/2 -ml-[22px] -mt-[22px] flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&>svg]:h-5 [&>svg]:w-5"
          >
            {it.icon}
          </motion.button>
        );
      })}
      <button type="button" aria-expanded={isOpen} aria-label={isOpen ? "Close dock" : "Open dock"} onClick={() => set(!isOpen)} className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md transition-transform duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background">
        <motion.span animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: reduce ? 0 : 0.2 }}><PlusIcon className="h-6 w-6" /></motion.span>
      </button>
    </div>
  );
});
DockOrbit.displayName = "DockOrbit";

export { DockOrbit };
