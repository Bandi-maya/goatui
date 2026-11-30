"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RankHandleRowProps extends Omit<React.HTMLAttributes<HTMLLIElement>, "title"> {
  label: string;
  /** Place in the list, starting at 1. */
  rank: number;
  total: number;
  /** Called with -1 to move up or 1 to move down. */
  onMove?: (direction: -1 | 1) => void;
}

/** A backlog row for ordering. The grip is a keyboard target too: focus it and press the up or down arrow key, or use the chevron buttons. The rank reads out as "Rank 2 of 5". Meant to sit inside a list. */
const RankHandleRow = React.forwardRef<HTMLLIElement, RankHandleRowProps>(({ label, rank, total, onMove, className, ...props }, ref) => {
  const ic = { width: 16, height: 16, viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  const btn = "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-transform duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-30 [@media(hover:hover)]:hover:bg-muted";
  const key = (e: React.KeyboardEvent) => { if (e.key === "ArrowUp" && rank > 1) { e.preventDefault(); onMove?.(-1); } else if (e.key === "ArrowDown" && rank < total) { e.preventDefault(); onMove?.(1); } };
  return (
    <li ref={ref} className={cn("flex w-[34rem] max-w-full list-none items-center gap-1 rounded-full border border-border bg-card pl-1 pr-1", className)} {...props}>
      <span role="button" tabIndex={0} aria-label={"Reorder " + label + ". Rank " + rank + " of " + total + ". Use up and down arrow keys."} onKeyDown={key} className="inline-flex h-11 w-9 shrink-0 cursor-grab items-center justify-center rounded-full text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        <svg width="12" height="16" viewBox="0 0 12 16" fill="currentColor" aria-hidden>{[3, 8, 13].map((y) => <React.Fragment key={y}><circle cx="3" cy={y} r="1.300" /><circle cx="9" cy={y} r="1.300" /></React.Fragment>)}</svg>
      </span>
      <span aria-hidden className="w-6 shrink-0 text-center text-xs tabular-nums text-muted-foreground">{rank}</span>
      <span className="min-w-0 flex-1 truncate text-sm text-foreground">{label}</span>
      <button type="button" aria-label={"Move " + label + " up"} disabled={rank <= 1} onClick={() => onMove?.(-1)} className={btn}><svg {...ic}><path d="M4 10l4-4 4 4" /></svg></button>
      <button type="button" aria-label={"Move " + label + " down"} disabled={rank >= total} onClick={() => onMove?.(1)} className={btn}><svg {...ic}><path d="M4 6l4 4 4-4" /></svg></button>
    </li>
  );
});
RankHandleRow.displayName = "RankHandleRow";
export { RankHandleRow };
