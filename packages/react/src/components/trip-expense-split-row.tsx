"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface TripExpenseSplitRowProps extends Base {
  title: string;
  /** Who paid. */
  paidBy: string;
  /** Total text, passed in, for example "$84.00". */
  total: string;
  /** Each person's share text, for example "$28.00". */
  share: string;
  /** Number of people sharing. */
  people: number;
  /** Date text passed in. */
  date?: string;
}

/** Shared trip expense with who paid, the total and each person's share. No money moves. */
export const TripExpenseSplitRow = React.forwardRef<HTMLDivElement, TripExpenseSplitRowProps>(({ title, paidBy, total, share, people, date, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
    <div className="w-0 min-w-0 flex-1 overflow-hidden"><p className="m-0 truncate text-sm font-semibold text-foreground">{label ?? title}</p><p className="m-0 truncate text-xs text-muted-foreground">Paid by {paidBy}{date ? ` \u00b7 ${date}` : ""}</p></div>
    <div className="shrink-0 text-right"><p className="m-0 text-sm font-semibold tabular-nums text-foreground">{total}</p><p className="m-0 text-xs tabular-nums text-muted-foreground">{share} x {people}</p></div>
  </div>
));
TripExpenseSplitRow.displayName = "TripExpenseSplitRow";
