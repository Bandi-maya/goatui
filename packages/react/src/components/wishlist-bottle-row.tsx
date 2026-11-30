"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface WishlistBottleRowProps extends Base {
  name: string;
  maker?: string;
  /** Target price text, passed in. */
  target?: string;
  onRemove?: () => void;
  onMove?: () => void;
}

/** Wishlist entry for a bottle or bag with a target price, a move-to-cellar action and remove. */
export const WishlistBottleRow = React.forwardRef<HTMLDivElement, WishlistBottleRowProps>(({ name, maker, target, onRemove, onMove, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
    <div className="w-0 min-w-0 flex-1 overflow-hidden"><p className="m-0 truncate text-sm font-semibold text-foreground">{label ?? name}</p>{(maker || target) && <p className="m-0 truncate text-xs text-muted-foreground">{maker}{maker && target && " \u00b7 "}{target && `Target ${target}`}</p>}</div>
    {onMove && <button type="button" onClick={onMove} aria-label={`Move ${name} to cellar`} className="h-8 shrink-0 rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Got it</button>}
    {onRemove && <button type="button" onClick={onRemove} aria-label={`Remove ${name}`} className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-muted-foreground appearance-none border-0 bg-transparent p-0 transition-transform active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring hover:bg-muted">{"\u00d7"}</button>}
  </div>
));
WishlistBottleRow.displayName = "WishlistBottleRow";
