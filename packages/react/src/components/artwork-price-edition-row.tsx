"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ArtworkPriceEditionRowProps extends Base {
  /** Artwork title. */
  artwork: string;
  /** Price text, for example "$1,800". */
  price: string;
  /** Edition text, for example "3 of 10". */
  edition?: string;
}

/** Artwork price and edition number row. */
export const ArtworkPriceEditionRow = React.forwardRef<HTMLDivElement, ArtworkPriceEditionRowProps>(({ artwork, price, edition, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? artwork}</p>
        {edition && <p className="m-0 break-words text-xs tabular-nums text-muted-foreground">Edition {edition}</p>}
      </div>
      <span className="shrink-0 text-base font-bold tabular-nums text-foreground">{price}</span>
    </div>
  );
});
ArtworkPriceEditionRow.displayName = "ArtworkPriceEditionRow";
