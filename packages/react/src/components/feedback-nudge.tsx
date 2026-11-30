"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useRovingKeys } from "./creative-utils";

export interface FeedbackResponse {
  rating: number;
  comment: string;
}

export interface FeedbackNudgeProps extends Omit<React.HTMLAttributes<HTMLElement>, "onSubmit"> {
  question?: string;
  /** Called once with the rating and optional comment. */
  onSubmit: (response: FeedbackResponse) => void;
  onDismiss?: () => void;
  /** Labels for 1 to 5. */
  labels?: readonly [string, string, string, string, string];
  thanksText?: string;
}

const LABELS = ["Poor", "Fair", "Okay", "Good", "Great"] as const;

/** Short survey nudge: pick 1 to 5, add an optional comment, send. Shows a thank-you after sending. Dismiss is always available. */
const FeedbackNudge = React.forwardRef<HTMLElement, FeedbackNudgeProps>(({ question = "How is it going so far?", onSubmit, onDismiss, labels = LABELS, thanksText = "Thanks for the feedback.", className, ...props }, ref) => {
  const [rating, setRating] = React.useState(0);
  const [comment, setComment] = React.useState("");
  const [sent, setSent] = React.useState(false);
  const onKeyDown = useRovingKeys({ select: true });
  const qid = React.useId();
  return (
    <section ref={ref} aria-label="Feedback" className={cn("relative w-80 rounded-2xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      {onDismiss && <button type="button" aria-label="Dismiss" onClick={onDismiss} className="absolute right-2 top-2 size-8 cursor-pointer rounded-full text-xs text-muted-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">✕</button>}
      {sent ? <p role="status" className="py-2 text-sm">{thanksText}</p> : (
        <form onSubmit={(e) => { e.preventDefault(); if (!rating) return; onSubmit({ rating, comment: comment.trim() }); setSent(true); }} className="space-y-3">
          <h3 id={qid} className="pr-8 text-sm font-semibold">{question}</h3>
          <div role="radiogroup" aria-labelledby={qid} onKeyDown={onKeyDown} className="flex gap-1">
            {labels.map((l, i) => {
              const n = i + 1;
              return (
                <button key={n} type="button" role="radio" aria-checked={rating === n} aria-label={`${n}, ${l}`} data-roving tabIndex={rating === n || (rating === 0 && n === 1) ? 0 : -1} onClick={() => setRating(n)} className={cn("flex min-h-10 flex-1 cursor-pointer flex-col items-center justify-center rounded-lg border text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", rating === n ? "border-primary bg-primary text-primary-foreground" : "border-border hover:bg-muted")}>
                  <span className="font-semibold tabular-nums">{n}</span>
                  <span className="text-[10px] opacity-80">{l}</span>
                </button>
              );
            })}
          </div>
          {rating > 0 && <textarea aria-label="Comment (optional)" value={comment} onChange={(e) => setComment(e.target.value)} maxLength={500} rows={2} placeholder="Anything we should know? (optional)" className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />}
          <button type="submit" disabled={!rating} className="min-h-9 cursor-pointer rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Send</button>
        </form>
      )}
    </section>
  );
});
FeedbackNudge.displayName = "FeedbackNudge";

export { FeedbackNudge };
