"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { EASE_OUT, TAP } from "../lib/date-shared";

export interface FanAction {
  label: string;
  icon?: React.ReactNode;
}

export interface FanContextMenuProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  actions?: FanAction[];
  triggerLabel?: string;
  onSelect?: (label: string) => void;
}

const DEFAULT_ACTIONS: FanAction[] = [
  { label: "Copy" }, { label: "Move" }, { label: "Share" }, { label: "Archive" }, { label: "Delete" },
];

/** Migration of gallery ModalFamily.FanContextMenu. Radial fan of quick actions around a center core. */
export const FanContextMenu = React.forwardRef<HTMLDivElement, FanContextMenuProps>(function FanContextMenu(
  { className, actions = DEFAULT_ACTIONS, triggerLabel = "Fan menu", onSelect, ...props }, ref
) {
  const reduce = useReducedMotion();
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, [open]);

  const n = actions.length;
  const spread = Math.min(160, 40 + n * 20); // total fan angle in degrees
  const start = -90 - spread / 2;

  return (
    <div ref={ref} className={cn("inline-block", className)} {...props}>
      <motion.button
        type="button"
        whileTap={reduce ? undefined : TAP}
        onClick={() => setOpen(true)}
        aria-haspopup="menu"
        aria-expanded={open}
        className={cn("flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-muted", FOCUS_RING)}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" className="size-3.5" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
        {triggerLabel}
      </motion.button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.12 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/20"
            onClick={() => setOpen(false)}
          >
            <div role="menu" aria-label="Quick actions" className="relative" onClick={(e) => e.stopPropagation()}>
              <div className="flex size-12 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-lg">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="size-5" aria-hidden="true"><path d="M12 3l1.9 5.8 5.8 1.9-5.8 1.9L12 18.4l-1.9-5.8-5.8-1.9 5.8-1.9Z" /></svg>
              </div>
              {actions.map((a, i) => {
                const angle = (start + (spread * (n === 1 ? 0.5 : i / (n - 1 || 1)))) * (Math.PI / 180);
                const dist = 92;
                const x = Math.cos(angle) * dist;
                const y = Math.sin(angle) * dist;
                return (
                  <motion.button
                    key={a.label}
                    type="button"
                    role="menuitem"
                    initial={reduce ? { opacity: 0 } : { opacity: 0, x: 0, y: 0, scale: 0.5 }}
                    animate={{ opacity: 1, x, y, scale: 1 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, x: 0, y: 0, scale: 0.5 }}
                    transition={{ duration: 0.2, ease: EASE_OUT, delay: reduce ? 0 : i * 0.03 }}
                    onClick={() => { onSelect?.(a.label); setOpen(false); }}
                    className={cn(
                      "absolute left-1/2 top-1/2 -ml-10 -mt-4 flex h-8 w-20 items-center justify-center gap-1 rounded-full border border-border bg-popover text-[11px] font-semibold text-popover-foreground shadow-md transition-colors hover:bg-muted",
                      FOCUS_RING
                    )}
                  >
                    {a.icon}
                    {a.label}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
});
