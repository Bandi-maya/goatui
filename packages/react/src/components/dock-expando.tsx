"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { ChevronLeftIcon, ChevronRightIcon } from "../lib/nav-icons";
import type { DockItem } from "./dock-types";

export interface DockExpandoProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  items: readonly DockItem[];
  onSelect?: (id: string) => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

/** Compact icon pill that widens to show a label next to every launcher. */
const DockExpando = React.forwardRef<HTMLDivElement, DockExpandoProps>(({ items, onSelect, open, defaultOpen = false, onOpenChange, className, ...props }, ref) => {
  const reduce = useReducedMotion();
  const [inner, setInner] = React.useState(defaultOpen);
  const isOpen = open ?? inner;
  const set = (v: boolean) => { if (open === undefined) setInner(v); onOpenChange?.(v); };
  return (
    <div ref={ref} role="toolbar" aria-label="Dock" className={cn("inline-flex items-center gap-1 rounded-full border border-border bg-card p-1.5", className)} {...props}>
      {items.map((it) => (
        <button key={it.id} type="button" disabled={it.disabled} aria-label={it.label} onClick={() => onSelect?.(it.id)} className="flex h-11 items-center rounded-full px-3 text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50 [&>svg]:h-5 [&>svg]:w-5">
          {it.icon}
          <motion.span initial={false} animate={{ width: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0, marginLeft: isOpen ? 8 : 0 }} transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }} className="overflow-hidden whitespace-nowrap text-sm" aria-hidden={!isOpen}>
            {it.label}
          </motion.span>
        </button>
      ))}
      <button type="button" aria-expanded={isOpen} aria-label={isOpen ? "Collapse labels" : "Expand labels"} onClick={() => set(!isOpen)} className="flex h-11 w-11 items-center justify-center rounded-full bg-muted text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        {isOpen ? <ChevronLeftIcon className="h-4 w-4" /> : <ChevronRightIcon className="h-4 w-4" />}
      </button>
    </div>
  );
});
DockExpando.displayName = "DockExpando";

export { DockExpando };
