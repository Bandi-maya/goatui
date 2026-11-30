"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ReorderListItem {
  id: string;
  label: React.ReactNode;
}

export interface ReorderListProps extends Omit<React.HTMLAttributes<HTMLOListElement>, "onChange" | "children"> {
  items: readonly ReorderListItem[];
  onReorder: (items: ReorderListItem[]) => void;
  /** Used in the move buttons' accessible names, e.g. "Move up". */
  moveUpLabel?: string;
  moveDownLabel?: string;
}

const arrow = (up: boolean) => (
  <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={up ? "M4 10l4-4 4 4" : "M4 6l4 4 4-4"} />
  </svg>
);

/** Controlled list with move up and down buttons. Reordering works without drag and drop, so it is fully keyboard accessible. */
const ReorderList = React.forwardRef<HTMLOListElement, ReorderListProps>(({ items, onReorder, moveUpLabel = "Move up", moveDownLabel = "Move down", className, ...props }, ref) => {
  const [live, setLive] = React.useState("");
  const move = (i: number, d: -1 | 1) => {
    const j = i + d;
    if (j < 0 || j >= items.length) return;
    const next = [...items];
    [next[i], next[j]] = [next[j], next[i]];
    onReorder(next);
    setLive(`Moved to position ${j + 1} of ${items.length}`);
  };
  const btn = "flex size-9 cursor-pointer items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-30";
  return (
    <>
      <ol ref={ref} className={cn("divide-y divide-border overflow-hidden rounded-xl border border-border bg-card", className)} {...props}>
        {items.map((it, i) => (
          <li key={it.id} className="flex items-center gap-2 px-3 py-1.5 text-sm">
            <span className="w-5 text-xs tabular-nums text-muted-foreground">{i + 1}</span>
            <span className="min-w-0 flex-1 truncate">{it.label}</span>
            <button type="button" className={btn} disabled={i === 0} onClick={() => move(i, -1)} aria-label={`${moveUpLabel}: ${typeof it.label === "string" ? it.label : it.id}`}>{arrow(true)}</button>
            <button type="button" className={btn} disabled={i === items.length - 1} onClick={() => move(i, 1)} aria-label={`${moveDownLabel}: ${typeof it.label === "string" ? it.label : it.id}`}>{arrow(false)}</button>
          </li>
        ))}
      </ol>
      <span role="status" aria-live="polite" className="sr-only">{live}</span>
    </>
  );
});
ReorderList.displayName = "ReorderList";

export { ReorderList };
