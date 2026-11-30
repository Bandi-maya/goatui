"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ListenerReviewRowPropsHx extends Base {
  listener: string;
  /** Rating from 1 to 5. */
  rating: number;
  /** Review text. */
  text: string;
}

/** Listener review row. The rating is also written as words. */
export const ListenerReviewRowHx = React.forwardRef<HTMLDivElement, ListenerReviewRowPropsHx>(({ listener, rating, text, className, label, ...props }, ref) => {
  const r = Math.max(1, Math.min(5, Math.round(rating)));
  return (
    <div ref={ref} className={cn("box-border w-full max-w-lg rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="flex items-center gap-2">
        <p className="m-0 w-0 min-w-0 flex-1 break-words text-sm font-semibold text-foreground">{label ?? listener}</p>
        <span className="flex shrink-0 gap-0.5" aria-hidden>{[1, 2, 3, 4, 5].map((n) => <svg key={n} width="12" height="12" viewBox="0 0 24 24" className={n <= r ? "fill-warning text-warning" : "fill-muted text-muted"}><path d="M12 2l3 6.9 7.5.7-5.7 5 1.7 7.4L12 18l-6.5 4 1.7-7.4-5.7-5 7.5-.7z" /></svg>)}</span>
        <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{r} out of 5</span>
      </div>
      <p className="m-0 mt-0.5 break-words text-sm text-foreground">{text}</p>
    </div>
  );
});
ListenerReviewRowHx.displayName = "ListenerReviewRowHx";
