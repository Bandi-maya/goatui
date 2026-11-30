"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DailySpecialNoteRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  special?: string;
  note?: string;
  price?: number;
  soldOut?: boolean;
}

/** Daily special note row: today's special with the note for staff and a sold out state. */
export const DailySpecialNoteRow = React.forwardRef<HTMLDivElement, DailySpecialNoteRowProps>(function DailySpecialNoteRow(
  { className, special = "Cardamom latte with jaggery", note = "Use the oat milk batch from this morning. Mention it is lightly sweet.", price = 220, soldOut = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="flex items-baseline justify-between gap-3">
        <p className={cn("min-w-0 break-words text-sm font-medium", soldOut ? "text-muted-foreground line-through" : "text-foreground")}>{special}</p>
        {soldOut ? (
          <span className="shrink-0 rounded-full border border-destructive/40 bg-destructive/10 px-2 py-0.5 text-xs font-medium text-destructive">Sold out</span>
        ) : (
          <p className="shrink-0 text-sm font-semibold tabular-nums text-foreground">{price.toLocaleString("en-IN")}</p>
        )}
      </div>
      <p className="break-words text-xs text-muted-foreground">{note}</p>
    </div>
  );
});
