"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { IconCheck } from "../lib/sections";

export interface PackingItem {
  id: string;
  label: string;
  packed?: boolean;
}

export interface PackingChecklistProps extends Omit<React.HTMLAttributes<HTMLElement>, "title" | "onChange" | "onToggle"> {
  "aria-label": string;
  title?: string;
  items: PackingItem[];
  onToggle?: (id: string, packed: boolean) => void;
}

/** Packing checklist: tap-to-pack rows with an overall progress bar. */
const PackingChecklist = React.forwardRef<HTMLElement, PackingChecklistProps>(
  ({ className, "aria-label": ariaLabel, title = "Packing", items, onToggle, ...props }, ref) => {
    const [inner, setInner] = React.useState<Record<string, boolean>>({});
    const isPacked = (it: PackingItem) => inner[it.id] ?? it.packed ?? false;
    const done = items.filter(isPacked).length;
    const pct = items.length > 0 ? (done / items.length) * 100 : 0;
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-md px-4 py-8 sm:px-6">
          <div className="rounded-2xl border border-border bg-card p-4 sm:p-5">
            <div className="flex items-baseline justify-between">
              <h2 className="text-sm font-semibold tracking-tight text-foreground">{title}</h2>
              <p aria-live="polite" className="text-xs tabular-nums text-muted-foreground">
                {done} of {items.length} packed
              </p>
            </div>
            <div
              role="progressbar"
              aria-label={`${title} progress`}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(pct)}
              className="mt-2 h-2 overflow-hidden rounded-full bg-muted"
            >
              <div className={cn("h-full rounded-full transition-[width] motion-reduce:transition-none", pct >= 100 ? "bg-success" : "bg-primary")} style={{ width: `${pct}%` }} />
            </div>
            <ul className="mt-3 space-y-1">
              {items.map((it) => {
                const on = isPacked(it);
                return (
                  <li key={it.id}>
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={on}
                      onClick={() => {
                        setInner((m) => ({ ...m, [it.id]: !on }));
                        onToggle?.(it.id, !on);
                      }}
                      className="flex min-h-11 w-full items-center gap-2.5 rounded-xl px-2 text-left transition-colors hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span
                        aria-hidden
                        className={cn(
                          "inline-flex size-5 shrink-0 items-center justify-center rounded-md border",
                          on ? "border-success bg-success text-success-foreground" : "border-border text-transparent"
                        )}
                      >
                        <IconCheck size={13} />
                      </span>
                      <span className={cn("min-w-0 flex-1 truncate text-sm", on ? "text-muted-foreground line-through" : "text-foreground")}>{it.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>
    );
  }
);
PackingChecklist.displayName = "PackingChecklist";

export { PackingChecklist };
