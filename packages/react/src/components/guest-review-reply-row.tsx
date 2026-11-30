"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** A guest left a review; write the reply that future guests will read. */
export interface GuestReviewReplyRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onReply"> {
  guestName?: string;
  starsLabel?: string;
  reviewText?: string;
  onReply?: (text: string) => void;
}

export const GuestReviewReplyRow = React.forwardRef<HTMLDivElement, GuestReviewReplyRowProps>(
  function GuestReviewReplyRow(
    {
      className,
      guestName = "Sample Guest",
      starsLabel = "5 stars",
      reviewText = "Loved the loft. Quiet street, quick replies, and the coffee was a nice touch.",
      onReply,
      ...props
    },
    ref
  ) {
    const [composing, setComposing] = React.useState(false);
    const [draft, setDraft] = React.useState("");
    const [sent, setSent] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium text-foreground">{guestName}</p>
          <span className="rounded-full bg-warning/15 px-2 py-0.5 text-xs font-medium tabular-nums text-warning">{starsLabel}</span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">{reviewText}</p>
        {sent ? (
          <p role="status" aria-live="polite" className="mt-2 rounded-md bg-muted px-2 py-1.5 text-xs text-foreground">
            Your reply: {draft}
          </p>
        ) : composing ? (
          <div className="mt-2 flex gap-1.5">
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              aria-label="Your reply"
              placeholder="Thanks for staying..."
              className="min-w-0 flex-1 rounded-md border border-border bg-background px-2 py-1.5 text-xs text-foreground placeholder:text-muted-foreground"
            />
            <button
              type="button"
              onClick={() => {
                if (!draft.trim()) return;
                setSent(true);
                onReply?.(draft.trim());
              }}
              className="rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none"
            >
              Post reply
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setComposing(true)}
            className="mt-2 rounded-md border border-border bg-transparent px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted active:scale-[0.97] motion-reduce:transition-none"
          >
            Reply publicly
          </button>
        )}
        {!sent && (
          <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
            Replies show under the review for every future guest.
          </p>
        )}
      </div>
    );
  }
);

export default GuestReviewReplyRow;
