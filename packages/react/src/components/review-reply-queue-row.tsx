"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ReviewReplyQueueRowProps extends Base {
  /** Reviewer name. */
  reviewer: string;
  /** Stars 1 to 5. */
  stars: number;
  /** Review text, trimmed by the component. */
  text: string;
  /** Age text passed in. */
  age?: string;
  onReply?: () => void;
}

/** Unanswered review row. The stars are written as "4 of 5 stars". */
export const ReviewReplyQueueRow = React.forwardRef<HTMLDivElement, ReviewReplyQueueRowProps>(({ reviewer, stars, text, age, onReply, className, label, ...props }, ref) => {
  const s = Math.min(5, Math.max(0, Math.round(stars)));
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1 overflow-hidden"><p className="m-0 truncate text-sm font-semibold text-foreground">{label ?? reviewer} <span className="text-xs font-medium tabular-nums text-muted-foreground">{s} of 5 stars{age ? ` \u00b7 ${age}` : ""}</span></p><p className="m-0 truncate text-xs text-muted-foreground">{text}</p></div>
      {onReply && <button type="button" onClick={onReply} aria-label={`Reply to ${reviewer}`} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Reply</button>}
    </div>
  );
});
ReviewReplyQueueRow.displayName = "ReviewReplyQueueRow";
