"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/use-controllable";

export interface SwitcherView {
  id: string;
  label: string;
  /** Live preview rendered under the switcher. */
  preview: React.ReactNode;
}

export interface ViewSwitcherProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  views: readonly SwitcherView[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
}

/** Segmented control that swaps a live preview. Arrow keys move between views. */
const ViewSwitcher = React.forwardRef<HTMLDivElement, ViewSwitcherProps>(({ views, value, defaultValue, onValueChange, className, ...props }, ref) => {
  const reduce = useReducedMotion();
  const uid = React.useId();
  const [cur, setCur] = useControllable(value, defaultValue ?? views[0]?.id ?? "", onValueChange);
  const idx = Math.max(views.findIndex((v) => v.id === cur), 0);
  const onKey = (e: React.KeyboardEvent) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = views[(idx + d + views.length) % views.length];
    setCur(next.id);
    (e.currentTarget.querySelectorAll<HTMLElement>('[role="tab"]')[(idx + d + views.length) % views.length])?.focus();
  };
  return (
    <div ref={ref} className={cn("flex flex-col gap-3", className)} {...props}>
      <div role="tablist" aria-label="View" onKeyDown={onKey} className="inline-flex self-start rounded-md bg-muted p-1">
        {views.map((v) => {
          const active = v.id === cur;
          return (
            <button key={v.id} id={`${uid}-t-${v.id}`} role="tab" type="button" aria-selected={active} aria-controls={`${uid}-p`} tabIndex={active ? 0 : -1} onClick={() => setCur(v.id)} className={cn("relative h-9 rounded-sm px-3 text-sm font-medium transition-[color,background-color,transform] duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", active ? "text-foreground" : "text-muted-foreground [@media(hover:hover)]:hover:text-foreground")}>
              {active && <motion.span layoutId={`vs-${uid}`} aria-hidden className="absolute inset-0 rounded-sm bg-card shadow-sm" transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 480, damping: 34 }} />}
              <span className="relative">{v.label}</span>
            </button>
          );
        })}
      </div>
      <div id={`${uid}-p`} role="tabpanel" aria-labelledby={`${uid}-t-${cur}`} className="rounded-md border border-border bg-card p-3">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={cur} initial={reduce ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.16, ease: [0.32, 0.72, 0, 1] }}>
            {views[idx]?.preview}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
});
ViewSwitcher.displayName = "ViewSwitcher";

export { ViewSwitcher };
