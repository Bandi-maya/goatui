"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { Initials } from "../lib/initials";
import type { ActivityItemWorker as ActivityItem } from "./activity-feed-worker";

export interface FilterableActivity extends ActivityItem {
  /** Category used by the filter chips. */
  type: string;
}

export interface FilterableActivityFeedProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  items: readonly FilterableActivity[];
  /** Controlled filter. "all" shows everything. */
  filter?: string;
  defaultFilter?: string;
  onFilterChange?: (filter: string) => void;
}

/** Feed with count chips on top. Choosing a chip filters the list, and rows animate in and out. */
const FilterableActivityFeed = React.forwardRef<HTMLDivElement, FilterableActivityFeedProps>(({ items, filter, defaultFilter = "all", onFilterChange, className, ...props }, ref) => {
  const reduce = useReducedMotion();
  const [inner, setInner] = React.useState(defaultFilter);
  const f = filter ?? inner;
  const set = (v: string) => { if (filter === undefined) setInner(v); onFilterChange?.(v); };
  const types = Array.from(new Set(items.map((i) => i.type)));
  const shown = f === "all" ? items : items.filter((i) => i.type === f);
  const chip = (id: string, label: string, count: number) => (
    <button key={id} type="button" aria-pressed={f === id} onClick={() => set(id)} className={cn("inline-flex h-9 items-center gap-1.5 rounded-full border px-3 text-sm capitalize transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", f === id ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground hover:bg-muted")}>
      {label}<span className="text-xs tabular-nums opacity-70">{count}</span>
    </button>
  );
  return (
    <div ref={ref} className={cn("flex flex-col gap-3", className)} {...props}>
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter activity">
        {chip("all", "All", items.length)}
        {types.map((t) => chip(t, t, items.filter((i) => i.type === t).length))}
      </div>
      <ul aria-live="polite">
        <AnimatePresence initial={false}>
          {shown.map((it) => (
            <motion.li key={it.id} layout={!reduce} initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.2, ease: [0.32, 0.72, 0, 1] }} className="flex gap-3 py-2.5">
              <Initials name={it.actor} src={it.avatarSrc} />
              <p className="min-w-0 flex-1 text-sm text-muted-foreground">
                <span className="font-medium text-foreground">{it.actor}</span> {it.action}{it.target && <> <span className="font-medium text-foreground">{it.target}</span></>}
              </p>
              <time className="shrink-0 text-xs tabular-nums text-muted-foreground">{it.time}</time>
            </motion.li>
          ))}
        </AnimatePresence>
        {shown.length === 0 && <li className="py-6 text-center text-sm text-muted-foreground">No activity of this type</li>}
      </ul>
    </div>
  );
});
FilterableActivityFeed.displayName = "FilterableActivityFeed";

export { FilterableActivityFeed };
