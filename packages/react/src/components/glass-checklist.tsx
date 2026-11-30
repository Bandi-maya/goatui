"use client";

import * as React from "react";
import { GlassPanel, type GlassPanelProps } from "./glass-panel";
import { cn } from "../lib/utils";

export interface GlassChecklistItem {
  id: string;
  label: string;
  done?: boolean;
}

export interface GlassChecklistProps extends Omit<GlassPanelProps, "children" | "onChange"> {
  items: readonly GlassChecklistItem[];
  title?: string;
  /** Called with the item id and its new state after a press. */
  onItemToggle?: (id: string, done: boolean) => void;
}

/** Onboarding checklist on a liquid glass lens with a live progress bar. */
const GlassChecklist = React.forwardRef<HTMLDivElement, GlassChecklistProps>(({ items, title = "Getting started", onItemToggle, height = 320, className, ...props }, ref) => {
  const [done, setDone] = React.useState<Set<string>>(() => new Set(items.filter((i) => i.done).map((i) => i.id)));
  const count = items.filter((i) => done.has(i.id)).length;
  return (
    <GlassPanel ref={ref} height={height} className={cn("max-w-sm", className)} {...props}>
      <div className="w-full text-left">
        <div className="flex items-center justify-between text-sm">
          <strong className="font-semibold">{title}</strong>
          <span aria-live="polite" className="tabular-nums text-white/80">{count}/{items.length}</span>
        </div>
        <div role="progressbar" aria-label="Progress" aria-valuemin={0} aria-valuemax={items.length} aria-valuenow={count} className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/20">
          <span className="block h-full origin-left rounded-full bg-white transition-[width] duration-300 ease-out motion-reduce:transition-none" style={{ width: `${items.length ? (count / items.length) * 100 : 0}%` }} />
        </div>
        <ul className="mt-2">
          {items.map((t) => {
            const on = done.has(t.id);
            return (
              <li key={t.id}>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => {
                    setDone((s) => {
                      const n = new Set(s);
                      if (on) n.delete(t.id);
                      else n.add(t.id);
                      return n;
                    });
                    onItemToggle?.(t.id, !on);
                  }}
                  className="flex min-h-11 w-full items-center gap-3 rounded-lg px-1 text-left text-sm transition-[transform,background-color] hover:bg-white/10 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span aria-hidden="true" className={cn("flex size-5 shrink-0 items-center justify-center rounded-md border border-white/60", on && "border-white bg-white text-black")}>
                    {on && (
                      <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 6.5 5 9l4.5-5" /></svg>
                    )}
                  </span>
                  <span className={cn(on && "text-white/60 line-through")}>{t.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </GlassPanel>
  );
});
GlassChecklist.displayName = "GlassChecklist";

export { GlassChecklist };
