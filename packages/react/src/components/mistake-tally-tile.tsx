"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface MistakeTallyTileProps extends Base {
  count: number;
  onAdd: () => void;
  onUndo: () => void;
}

/** Slip counter for one run-through. Plus logs a slip, undo takes it back. */
export const MistakeTallyTile = React.forwardRef<HTMLDivElement, MistakeTallyTileProps>(({ count, onAdd, onUndo, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border w-full max-w-xs rounded-xl border border-border bg-card p-3", className)} {...props}>
    <p className="m-0 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label ?? "This run"}</p>
    <div className="mt-1 flex items-center gap-3">
      <button type="button" disabled={count <= 0} onClick={onUndo} aria-label="Undo last slip" className="grid h-10 w-10 shrink-0 appearance-none place-items-center rounded-full border border-border bg-card p-0 text-base font-semibold text-foreground hover:bg-muted disabled:opacity-40 active:scale-90 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{"\u2212"}</button>
      <p className="m-0 min-w-0 flex-1 text-center text-lg font-bold tabular-nums text-foreground" aria-live="polite">{count} {count === 1 ? "slip" : "slips"}</p>
      <button type="button" onClick={onAdd} aria-label="Log a slip" className="grid h-10 w-10 shrink-0 appearance-none place-items-center rounded-full border border-border bg-card p-0 text-base font-semibold text-foreground hover:bg-muted active:scale-90 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">+</button>
    </div>
  </div>
));
MistakeTallyTile.displayName = "MistakeTallyTile";
