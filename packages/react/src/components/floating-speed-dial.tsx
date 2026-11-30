"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface SpeedDialAction {
  label: string;
  icon?: React.ReactNode;
  onSelect?: () => void;
}

export interface FloatingSpeedDialProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Actions fanned out above the button, bottom first. */
  actions: SpeedDialAction[];
  /** Accessible name for the main button. */
  fabLabel?: string;
}

const Plus = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
    <path d="M9 3.5v11M3.5 9h11" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

/** A floating action button that fans its actions out above it. */
const FloatingSpeedDial = React.forwardRef<HTMLDivElement, FloatingSpeedDialProps>(
  ({ actions, fabLabel = "Quick actions", className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [open, setOpen] = React.useState(false);
    const root = React.useRef<HTMLDivElement | null>(null);

    React.useEffect(() => {
      if (!open) return;
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") setOpen(false);
      };
      document.addEventListener("keydown", onKey);
      return () => document.removeEventListener("keydown", onKey);
    }, [open]);

    return (
      <div
        ref={(node) => {
          root.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        className={cn("fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3", className)}
        {...props}
      >
        <AnimatePresence>
          {open
            ? actions.map((action, i) => (
                <motion.div
                  key={action.label}
                  className="flex items-center gap-2"
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.92 }}
                  transition={{ duration: 0.18, delay: reduce ? 0 : i * 0.04, ease: "easeOut" }}
                >
                  <span className="rounded-md border border-border bg-popover px-2.5 py-1 text-xs font-medium text-popover-foreground shadow">
                    {action.label}
                  </span>
                  <button
                    type="button"
                    aria-label={action.label}
                    className="grid h-11 w-11 place-items-center rounded-full border border-border bg-card text-foreground shadow-md transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    onClick={() => {
                      setOpen(false);
                      action.onSelect?.();
                    }}
                  >
                    {action.icon ?? action.label.charAt(0)}
                  </button>
                </motion.div>
              ))
            : null}
        </AnimatePresence>
        <motion.button
          type="button"
          aria-expanded={open}
          aria-label={fabLabel}
          className="grid h-14 w-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          animate={reduce ? {} : { rotate: open ? 45 : 0 }}
          transition={{ duration: 0.2 }}
          onClick={() => setOpen((o) => !o)}
        >
          <Plus />
        </motion.button>
      </div>
    );
  }
);
FloatingSpeedDial.displayName = "FloatingSpeedDial";

export { FloatingSpeedDial };
