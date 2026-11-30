"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface SouvenirWishlistRowProps extends Base {
  item: string;
  /** Who it is for. */
  forWho?: string;
  /** Budget text, passed in. */
  budget?: string;
  bought: boolean;
  onBoughtChange: (bought: boolean) => void;
}

/** Souvenir wishlist row with a bought checkbox, recipient and budget. */
export const SouvenirWishlistRow = React.forwardRef<HTMLLabelElement, SouvenirWishlistRowProps>(({ item, forWho, budget, bought, onBoughtChange, className, label, ...props }, ref) => (
  <label ref={ref} className={cn("box-border flex w-full max-w-lg cursor-pointer items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...(props as React.LabelHTMLAttributes<HTMLLabelElement>)}>
    <input type="checkbox" checked={bought} onChange={(e) => onBoughtChange(e.target.checked)} aria-label={`${item}, bought`} className="m-0 h-5 w-5 shrink-0 accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
    <span className="w-0 min-w-0 flex-1 overflow-hidden"><span className={cn("block truncate text-sm font-semibold", bought ? "text-muted-foreground line-through" : "text-foreground")}>{label ?? item}</span>{forWho && <span className="block truncate text-xs text-muted-foreground">For {forWho}</span>}</span>
    {budget && <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{budget}</span>}
    <span className="shrink-0 text-[11px] font-semibold text-foreground">{bought ? "Bought" : "To buy"}</span>
  </label>
));
SouvenirWishlistRow.displayName = "SouvenirWishlistRow";
