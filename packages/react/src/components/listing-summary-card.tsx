"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface ListingSummaryCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSelect"> {
  title?: string;
  address?: string;
  /** Preformatted, e.g. "₹1.2 Cr". */
  price?: string;
  beds?: number;
  baths?: number;
  /** Preformatted, e.g. "1,450 sqft". */
  area?: string;
  imageUrl?: string;
  badge?: string;
  listedAt?: string;
  onSelect?: () => void;
  href?: string;
}

/** Real-estate listing summary card: photo, price, bed/bath/area facts and a badge. */
export const ListingSummaryCard = React.forwardRef<HTMLDivElement, ListingSummaryCardProps>(function ListingSummaryCard(
  { className, title, address, price, beds, baths, area, imageUrl, badge, listedAt, onSelect, href, ...props }, ref
) {
  const facts = [
    beds != null && `${beds} bd`,
    baths != null && `${baths} ba`,
    area,
  ].filter(Boolean).join(" · ");
  const inner = (
    <>
      <div className="relative aspect-[4/3] w-full bg-muted">
        {imageUrl && <img alt="" src={imageUrl} className="absolute inset-0 size-full object-cover" />}
        {badge && <span className="absolute start-3 top-3 rounded-full bg-primary px-2 py-0.5 text-xs font-semibold text-primary-foreground">{badge}</span>}
      </div>
      <div className="p-4 text-left">
        <div className="flex items-baseline justify-between gap-2">
          {price && <p className="text-lg font-bold tabular-nums text-foreground">{price}</p>}
          {listedAt && <p className="text-xs text-muted-foreground">{listedAt}</p>}
        </div>
        <p className="mt-0.5 truncate text-sm font-medium text-foreground">{title}</p>
        {address && <p className="truncate text-xs text-muted-foreground">{address}</p>}
        {facts && <p className="mt-1.5 text-xs tabular-nums text-muted-foreground">{facts}</p>}
      </div>
    </>
  );
  const cls = cn("block w-full max-w-xs overflow-hidden rounded-xl border border-border bg-card text-card-foreground transition-colors hover:bg-muted/40", FOCUS_RING, className);
  return href ? (
    <a ref={ref as never} href={href} onClick={onSelect} className={cls} {...(props as Record<string, unknown>)}>{inner}</a>
  ) : (
    <button ref={ref as never} type="button" onClick={onSelect} className={cls} {...(props as Record<string, unknown>)}>{inner}</button>
  );
});
