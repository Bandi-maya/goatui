"use client";

import * as React from "react";
import { LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/use-controllable";

export interface PinnedItem {
  id: string;
  title: string;
  subtitle?: string;
}

export interface PinnedListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  items: readonly PinnedItem[];
  pinned?: readonly string[];
  defaultPinned?: readonly string[];
  onPinnedChange?: (ids: readonly string[]) => void;
}

/** A list where pinned rows float into a Pinned section and glide there when toggled. */
const PinnedList = React.forwardRef<HTMLDivElement, PinnedListProps>(({ items, pinned, defaultPinned = [], onPinnedChange, className, ...props }, ref) => {
  const reduce = useReducedMotion();
  const [pins, setPins] = useControllable<readonly string[]>(pinned, defaultPinned, onPinnedChange);
  const toggle = (id: string) => setPins(pins.includes(id) ? pins.filter((p) => p !== id) : [...pins, id]);
  const top = items.filter((i) => pins.includes(i.id));
  const rest = items.filter((i) => !pins.includes(i.id));
  const row = (i: PinnedItem, on: boolean) => (
    <motion.li key={i.id} layout={!reduce} transition={{ duration: 0.22, ease: [0.32, 0.72, 0, 1] }} className="flex min-h-12 items-center gap-3 px-3 py-2">
      <span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium text-foreground">{i.title}</span>{i.subtitle && <span className="block truncate text-xs text-muted-foreground">{i.subtitle}</span>}</span>
      <button type="button" aria-pressed={on} aria-label={`${on ? "Unpin" : "Pin"} ${i.title}`} onClick={() => toggle(i.id)} className={cn("flex h-9 w-9 items-center justify-center rounded-md transition-[color,transform] active:scale-[0.94] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", on ? "text-foreground" : "text-muted-foreground hover:text-foreground")}>
        <svg viewBox="0 0 20 20" className="h-4 w-4" fill={on ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden><path d="M7 2h6l-1 6 3 3v1H5v-1l3-3zM10 12v6" /></svg>
      </button>
    </motion.li>
  );
  return (
    <div ref={ref} className={cn("rounded-md border border-border bg-card", className)} {...props}>
      <LayoutGroup>
        {top.length > 0 && <><h3 className="border-b border-border px-3 py-1.5 text-xs font-medium uppercase tracking-wide text-muted-foreground">Pinned</h3><ul className="divide-y divide-border border-b border-border bg-muted/50">{top.map((i) => row(i, true))}</ul></>}
        <ul className="divide-y divide-border">{rest.map((i) => row(i, false))}</ul>
      </LayoutGroup>
    </div>
  );
});
PinnedList.displayName = "PinnedList";

export { PinnedList };
