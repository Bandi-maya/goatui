"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PastGift {
  year: string;
  item: string;
  direction: "gave" | "got";
}

/** What you and this person have already exchanged, so gifts never repeat. */
export interface GiftHistoryRowProps extends React.HTMLAttributes<HTMLDivElement> {
  personName?: string;
  gifts?: PastGift[];
}

export const GiftHistoryRow = React.forwardRef<HTMLDivElement, GiftHistoryRowProps>(
  function GiftHistoryRow(
    {
      className,
      personName = "Divya",
      gifts = [
        { year: "2025", item: "Brass bookmark", direction: "gave" },
        { year: "2025", item: "Pour-over kit", direction: "got" },
        { year: "2024", item: "Monstera cutting", direction: "gave" },
      ],
      ...props
    },
    ref
  ) {
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="font-serif text-lg text-foreground">Gift history with {personName}</p>
        <ul className="mt-3 space-y-1.5">
          {gifts.map((gift, i) => (
            <li key={`${gift.year}-${i}`} className="flex items-center gap-2 text-sm">
              <span className="w-10 shrink-0 text-xs text-muted-foreground tabular-nums">{gift.year}</span>
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-xs",
                  gift.direction === "gave" ? "bg-primary/10 text-primary" : "bg-success/10 text-success"
                )}
              >
                {gift.direction === "gave" ? "You gave" : "You got"}
              </span>
              <span className="min-w-0 flex-1 truncate text-foreground">{gift.item}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 border-t border-dashed border-border pt-2 text-xs text-muted-foreground">
          Ideas you already exchanged are hidden from suggestion lists.
        </p>
      </div>
    );
  }
);

export default GiftHistoryRow;
