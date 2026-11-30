"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { StarsDisplay } from "./review-stars";
import { CheckIcon } from "./trust-icons";

export interface ReviewEntryProps extends React.HTMLAttributes<HTMLElement> {
  author: string;
  /** Score from 0 to 5, halves allowed. */
  rating: number;
  date?: string;
  /** Headline of the review. */
  headline?: string;
  body: string;
  verified?: boolean;
  /** Starting helpful vote count. */
  helpfulCount?: number;
  /** Called with true when voted and false when the vote is taken back. */
  onHelpfulChange?: (voted: boolean) => void;
  /** Extra content under the review, such as an owner reply. */
  children?: React.ReactNode;
  /** Actions beside the vote, such as a report menu. */
  actions?: React.ReactNode;
}

/** One review with stars, author, text and a helpful vote that toggles and updates its count. */
const ReviewEntry = React.forwardRef<HTMLElement, ReviewEntryProps>(({ author, rating, date, headline, body, verified, helpfulCount = 0, onHelpfulChange, children, actions, className, ...props }, ref) => {
  const [voted, setVoted] = React.useState(false);
  return (
    <article ref={ref} className={cn("w-[34rem] max-w-full rounded-2xl border border-border bg-card p-4", className)} {...props}>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <StarsDisplay value={rating} />
        <span className="sr-only">Rated {rating} out of 5</span>
        {headline && <h3 className="m-0 min-w-0 text-sm font-semibold text-foreground">{headline}</h3>}
      </div>
      <p className="m-0 mt-1 flex flex-wrap items-center gap-x-2 text-xs text-muted-foreground"><span className="font-medium text-foreground">{author}</span>{verified && <span className="inline-flex items-center gap-1 text-emerald-600"><CheckIcon className="h-3 w-3" />Verified</span>}{date && <span>{date}</span>}</p>
      <p className="m-0 mt-3 text-sm leading-relaxed text-foreground">{body}</p>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button type="button" aria-pressed={voted} onClick={() => { setVoted(!voted); onHelpfulChange?.(!voted); }} className={cn("inline-flex h-11 items-center gap-2 rounded-full border px-4 text-sm font-medium tabular-nums transition-[color,background-color,transform] duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", voted ? "border-transparent bg-primary text-primary-foreground" : "border-border text-foreground [@media(hover:hover)]:hover:bg-muted")}>Helpful<span aria-hidden>({helpfulCount + (voted ? 1 : 0)})</span><span className="sr-only">, {helpfulCount + (voted ? 1 : 0)} people found this helpful</span></button>
        {actions}
      </div>
      {children}
    </article>
  );
});
ReviewEntry.displayName = "ReviewEntry";
export { ReviewEntry };
