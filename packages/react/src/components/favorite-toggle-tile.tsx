"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface FavoriteToggleTileProps extends Base {
  name: string;
  detail?: string;
  favorite: boolean;
  onFavoriteChange: (favorite: boolean) => void;
}

/** Tile with a heart toggle. The state is also written as "Favorite". */
export const FavoriteToggleTile = React.forwardRef<HTMLButtonElement, FavoriteToggleTileProps>(({ name, detail, favorite, onFavoriteChange, className, label, ...props }, ref) => (
  <button ref={ref as React.Ref<HTMLButtonElement>} type="button" aria-pressed={favorite} aria-label={label ?? `${name}, favorite`} onClick={() => onFavoriteChange(!favorite)} className={cn("box-border flex w-full max-w-[14rem] appearance-none flex-col items-start gap-1 rounded-xl border bg-card p-3 text-left transition-transform active:scale-[0.98] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", favorite ? "border-primary" : "border-border", className)} {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}>
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden className={favorite ? "fill-primary stroke-primary" : "fill-none stroke-muted-foreground"} strokeWidth="2" strokeLinejoin="round"><path d="M12 20.5s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.8a4.3 4.3 0 0 1 7.5 2.7c0 5.4-7.5 10-7.5 10z" /></svg>
    <span className="block text-sm font-semibold text-foreground">{name}</span>
    {detail && <span className="block text-xs text-muted-foreground">{detail}</span>}
    <span className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{favorite ? "Favorite" : "Not a favorite"}</span>
  </button>
));
FavoriteToggleTile.displayName = "FavoriteToggleTile";
