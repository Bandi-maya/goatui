"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ProofGallerySelectionCountTileProps extends Base {
  /** Photos picked so far. */
  selected: number;
  /** Photos the package allows. */
  allowed: number;
}

/** Proof gallery selection count. Says N of M selected and how many picks are left. */
export const ProofGallerySelectionCountTile = React.forwardRef<HTMLDivElement, ProofGallerySelectionCountTileProps>(({ selected, allowed, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border w-full max-w-[14rem] rounded-xl border border-border bg-card p-3", className)} {...props}>
      <p className="m-0 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label ?? "Selection"}</p>
      <p className="m-0 mt-1 text-2xl font-bold tabular-nums text-foreground">{selected} of {allowed} selected</p>
      <div role="progressbar" aria-label="Photos selected" aria-valuemin={0} aria-valuemax={allowed} aria-valuenow={Math.min(selected, allowed)} className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted"><div className={cn("h-full rounded-full", selected > allowed ? "bg-destructive" : selected === allowed ? "bg-success" : "bg-primary")} style={{ width: `${allowed > 0 ? Math.min(100, Math.round((selected / allowed) * 100)) : 0}%` }} /></div>
      <p className="m-0 mt-1 text-xs tabular-nums text-muted-foreground">{selected > allowed ? `${selected - allowed} over the limit` : selected === allowed ? "Selection full" : `${allowed - selected} picks left`}</p>
    </div>
  );
});
ProofGallerySelectionCountTile.displayName = "ProofGallerySelectionCountTile";
