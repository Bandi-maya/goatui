"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

const num = (n: number, locale: string) => new Intl.NumberFormat(locale).format(n);
export interface EarnHistoryRowProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title"> {
  /** What happened, for example "Order A-1001". */
  description: string;
  /** Date text. */
  date: string;
  /** Points change. Positive earns, negative spends. */
  points: number;
  /** Pending points are not yet usable. */
  pending?: boolean;
  locale?: string;
}

/** One line of points history. Sign is shown in text, not only color. */
export const EarnHistoryRow = React.forwardRef<HTMLDivElement, EarnHistoryRowProps>(({ description, date, points, pending, locale = "en-US", className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border flex w-full max-w-md items-center justify-between gap-3 border-b border-border py-2.5", className)} {...props}>
    <div className="grid min-w-0"><span className="truncate text-sm text-foreground">{description}</span><span className="text-xs text-muted-foreground">{date}{pending && " · Pending"}</span></div>
    <span aria-label={label ?? `${points >= 0 ? "Earned" : "Spent"} ${num(Math.abs(points), locale)} points${pending ? ", pending" : ""}`} className={cn("shrink-0 text-sm font-semibold tabular-nums", pending ? "text-muted-foreground" : points >= 0 ? "text-success" : "text-foreground")}>{points >= 0 ? "+" : "-"}{num(Math.abs(points), locale)}</span>
  </div>
));
EarnHistoryRow.displayName = "EarnHistoryRow";
