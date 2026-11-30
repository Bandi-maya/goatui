"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ReviewSnippetRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  book?: string;
  reviewer?: string;
  rating?: number;
  snippet?: string;
  helpfulCount?: number;
}

/** Book rating and review snippet row: stars, short excerpt and helpful count. */
export const ReviewSnippetRow = React.forwardRef<HTMLDivElement, ReviewSnippetRowProps>(function ReviewSnippetRow(
  {
    className,
    book = "Winterlight",
    reviewer = "Priya Nair",
    rating = 4,
    snippet = "Quiet, precise and warmer than the premise suggests. The last chapter re-earns every slow page.",
    helpfulCount = 23,
    ...props
  },
  ref
) {
  return (
    <div ref={ref} className={cn("w-full border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="flex items-center gap-2">
        <span className="flex shrink-0 gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
          {Array.from({ length: 5 }, (_, i) => (
            <svg key={i} viewBox="0 0 24 24" className={cn("size-3.5", i < rating ? "fill-warning" : "fill-muted-foreground/30")} aria-hidden="true">
              <path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8-6.1-3.4-6.1 3.4 1.4-6.8L2.2 9.1l6.9-.8L12 2z" />
            </svg>
          ))}
        </span>
        <p className="min-w-0 flex-1 break-words text-xs text-muted-foreground">
          <span className="font-medium text-foreground">{reviewer}</span> on {book}
        </p>
        <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{helpfulCount} helpful</span>
      </div>
      <p className="mt-1 break-words text-xs leading-relaxed text-foreground">&ldquo;{snippet}&rdquo;</p>
    </div>
  );
});
