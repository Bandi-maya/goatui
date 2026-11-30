"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface PostRevenueRowProps extends Omit<LoaderBaseProps, "children" | "title"> {
  title: string;
  published: string;
  /** Revenue in minor-free units, for example 1240.5. */
  revenue: number;
  views: number;
  currency?: string;
  locale?: string;
}

/** Post performance row with revenue and revenue per 1,000 views. */
export const PostRevenueRow = React.forwardRef<HTMLDivElement, PostRevenueRowProps>(({ title, published, revenue, views, currency = "USD", locale = "en-US", className, label, ...props }, ref) => {
  const money = new Intl.NumberFormat(locale, { style: "currency", currency });
  const rpm = views > 0 ? (revenue / views) * 1000 : null;
  return (
    <div ref={ref} role="listitem" aria-label={label ?? `${title}, ${money.format(revenue)}`} className={cn("box-border flex w-full items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="grid min-w-0 flex-1 gap-0.5"><span className="truncate text-sm font-semibold text-foreground">{title}</span><span className="text-xs text-muted-foreground">{published}, {new Intl.NumberFormat(locale).format(views)} views</span></div>
      <div className="grid shrink-0 justify-items-end gap-0.5"><span className="text-sm font-semibold tabular-nums text-foreground">{money.format(revenue)}</span><span className="text-[11px] tabular-nums text-muted-foreground">{rpm === null ? "No views" : `${money.format(rpm)} per 1K`}</span></div>
    </div>
  );
});
PostRevenueRow.displayName = "PostRevenueRow";
