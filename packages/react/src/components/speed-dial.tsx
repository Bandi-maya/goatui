"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface SpeedDialAction {
  id: string;
  label: string;
  icon: React.ReactNode;
  disabled?: boolean;
}

export interface SpeedDialProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  actions: readonly SpeedDialAction[];
  onSelect?: (id: string) => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Direction the actions stack. */
  direction?: "up" | "down" | "left" | "right";
  label?: string;
  icon?: React.ReactNode;
}

const stack = { up: "bottom-full mb-3 flex-col-reverse", down: "top-full mt-3 flex-col", left: "right-full mr-3 flex-row-reverse", right: "left-full ml-3 flex-row" } as const;

/** A floating action button that reveals labelled actions. Each action keeps its label as text. */
const SpeedDial = React.forwardRef<HTMLDivElement, SpeedDialProps>(
  ({ actions, onSelect, open, defaultOpen, onOpenChange, direction = "up", label = "Actions", icon = "+", className, ...props }, ref) => {
    const [inner, setInner] = React.useState(!!defaultOpen);
    const isOpen = open ?? inner;
    const set = (v: boolean) => {
      if (open === undefined) setInner(v);
      onOpenChange?.(v);
    };
    const reduce = useReducedMotion();
    const vertical = direction === "up" || direction === "down";
    return (
      <div ref={ref} className={cn("relative inline-flex", className)} onKeyDown={(e) => e.key === "Escape" && set(false)} {...props}>
        <div role="menu" aria-label={label} aria-hidden={!isOpen} className={cn("absolute flex items-center gap-2", stack[direction], vertical && "left-1/2 -translate-x-1/2 items-center")}>
          {actions.map((a, i) => (
            <motion.button
              key={a.id}
              type="button"
              role="menuitem"
              aria-label={a.label}
              title={a.label}
              disabled={a.disabled}
              tabIndex={isOpen ? 0 : -1}
              initial={false}
              animate={{ opacity: isOpen ? 1 : 0, scale: isOpen ? 1 : 0.4 }}
              transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 480, damping: 30, delay: isOpen ? i * 0.04 : 0 }}
              style={{ pointerEvents: isOpen ? "auto" : "none" }}
              onClick={() => (onSelect?.(a.id), set(false))}
              className="grid size-11 cursor-pointer place-items-center rounded-full border border-border bg-card text-foreground shadow-md hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
            >
              <span aria-hidden>{a.icon}</span>
            </motion.button>
          ))}
        </div>
        <button
          type="button"
          aria-label={label}
          aria-haspopup="menu"
          aria-expanded={isOpen}
          onClick={() => set(!isOpen)}
          className="grid size-14 cursor-pointer place-items-center rounded-full bg-primary text-2xl text-primary-foreground shadow-lg transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <motion.span aria-hidden animate={{ rotate: isOpen ? 45 : 0 }} transition={reduce ? { duration: 0 } : undefined}>{icon}</motion.span>
        </button>
      </div>
    );
  }
);
SpeedDial.displayName = "SpeedDial";

export { SpeedDial };
