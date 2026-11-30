"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type ReviewDecision = "approve" | "remove" | "escalate";
export interface ContentReviewCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** The reported content. */
  content: string;
  author: string;
  /** Rule that was reported, such as Harassment. */
  rule: string;
  /** The rule text, shown beside the content. */
  ruleText: string;
  /** Reporter note. */
  reporterNote?: string;
  onDecide?: (decision: ReviewDecision) => void;
}

/** Side by side review. The reported content sits left and the rule it may break sits right, stacked on narrow screens. Three decisions below, with the chosen one confirmed in words. */
const ContentReviewCard = React.forwardRef<HTMLDivElement, ContentReviewCardProps>(({ content, author, rule, ruleText, reporterNote, onDecide, className, ...props }, ref) => {
  const [done, setDone] = React.useState<ReviewDecision | null>(null);
  const decide = (d: ReviewDecision) => { setDone(d); onDecide?.(d); };
  const WORD: Record<ReviewDecision, string> = { approve: "Approved and kept up", remove: "Content removed", escalate: "Escalated to a senior moderator" };
  return (
    <div ref={ref} className={cn("w-full max-w-2xl rounded-md border border-border bg-card", className)} {...props}>
      <div className="grid gap-px bg-border sm:grid-cols-2">
        <section aria-label="Reported content" className="bg-card p-3"><h3 className="text-xs font-semibold uppercase text-muted-foreground">Reported content</h3><p className="mt-1 text-xs text-muted-foreground">By {author}</p><blockquote className="mt-2 border-l-2 border-foreground pl-3 text-sm text-foreground">{content}</blockquote>{reporterNote && <p className="mt-2 text-xs text-muted-foreground">Reporter says: {reporterNote}</p>}</section>
        <section aria-label="Rule" className="bg-card p-3"><h3 className="text-xs font-semibold uppercase text-muted-foreground">Rule</h3><p className="mt-1 text-sm font-semibold text-foreground">{rule}</p><p className="mt-2 text-sm text-foreground">{ruleText}</p></section>
      </div>
      <div className="flex flex-wrap items-center gap-2 border-t border-border p-3">
        {(["approve", "remove", "escalate"] as const).map((d) => <button key={d} type="button" aria-pressed={done === d} onClick={() => decide(d)} className={cn("min-h-11 rounded-md border-2 px-4 text-sm font-medium capitalize active:scale-[0.96]", done === d ? "border-foreground bg-foreground text-background" : "border-border text-foreground", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}>{d === "approve" ? "Keep up" : d}</button>)}
        <p role="status" className="ml-auto text-sm text-foreground">{done ? WORD[done] : ""}</p>
      </div>
    </div>
  );
});
ContentReviewCard.displayName = "ContentReviewCard";

export { ContentReviewCard };
