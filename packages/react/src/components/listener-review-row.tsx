"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ListenerReviewRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  reviewer?: string;
  rating?: number;
  quote?: string;
  platform?: string;
  date?: string;
}

/** Listener review row: reviewer, rating dots, the quoted review and where it was left. */
export const ListenerReviewRow = React.forwardRef<HTMLDivElement, ListenerReviewRowProps>(function ListenerReviewRow(
  { className, reviewer = "Kavya M.", rating = 4, quote = "The episode on async work changed how my team runs Mondays.", platform = "Apple Podcasts", date = "1 Dec", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="flex items-center gap-2">
        <div className="flex gap-0.5" role="img" aria-label={`${rating} out of 5`}>
          {[1, 2, 3, 4, 5].map((i) => (
            <span key={i} className={cn("size-2 rounded-full", i <= rating ? "bg-warning" : "bg-muted")} />
          ))}
        </div>
        <p className="min-w-0 break-words text-xs font-medium text-foreground">{reviewer}</p>
        <p className="ml-auto shrink-0 text-xs text-muted-foreground">{platform} · {date}</p>
      </div>
      <p className="mt-1 break-words text-sm text-foreground">{quote}</p>
    </div>
  );
});
