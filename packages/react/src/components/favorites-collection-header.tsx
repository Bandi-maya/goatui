"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface FavoritesCollectionHeaderProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect"> {
  name: string;
  count: number;
  /** Noun for the count. Default "items". */
  noun?: string;
  description?: string;
  /** Up to three cover image urls shown as a stack. */
  covers?: string[];
  isPrivate?: boolean;
  onShare?: () => void;
  onEdit?: () => void;
}

/** Collection header with a cover stack, name, count and actions. */
export const FavoritesCollectionHeader = React.forwardRef<HTMLDivElement, FavoritesCollectionHeaderProps>(({ name, count, noun = "items", description, covers = [], isPrivate, onShare, onEdit, className, label, ...props }, ref) => {
  const btn = "box-border h-8 appearance-none rounded-lg border border-border bg-transparent px-3 text-xs font-semibold text-foreground transition-transform hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-md items-center gap-4 rounded-xl border border-border bg-card p-4", className)} {...props}>
      <div aria-hidden className="relative h-16 w-20 shrink-0">{covers.slice(0, 3).map((c, i) => <img key={i} src={c} alt="" className="absolute top-0 h-14 w-14 rounded-lg border-2 border-card object-cover" style={{ left: i * 12, zIndex: 3 - i, top: i * 4 }} />)}{covers.length === 0 && <span className="grid h-14 w-14 place-items-center rounded-lg bg-muted text-lg">{"\u2665"}</span>}</div>
      <div className="w-0 min-w-0 flex-1 overflow-hidden">
        <h2 className="m-0 truncate text-lg font-semibold text-foreground">{label ?? name}</h2>
        <p className="m-0 text-xs tabular-nums text-muted-foreground">{count} {count === 1 ? noun.replace(/s$/, "") : noun}{isPrivate !== undefined && ` · ${isPrivate ? "Private" : "Shared"}`}</p>
        {description && <p className="m-0 mt-1 text-xs text-foreground">{description}</p>}
        {(onShare || onEdit) && <div className="mt-2 flex gap-2">{onEdit && <button type="button" onClick={onEdit} className={btn}>Edit</button>}{onShare && <button type="button" onClick={onShare} className={btn}>Share</button>}</div>}
      </div>
    </div>
  );
});
FavoritesCollectionHeader.displayName = "FavoritesCollectionHeader";
