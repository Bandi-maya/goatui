"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "./trust-icons";

export interface CommunityAnswerCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  question: string;
  answer: string;
  author: string;
  /** Marks the answer as the accepted one. */
  accepted?: boolean;
  votes?: number;
  replyCount?: number;
  onVoteChange?: (voted: boolean) => void;
  onOpenThread?: () => void;
}

/** A community forum result: the question, the best answer with an Accepted tag, a vote toggle and a link to the thread. */
const CommunityAnswerCard = React.forwardRef<HTMLElement, CommunityAnswerCardProps>(({ question, answer, author, accepted, votes = 0, replyCount, onVoteChange, onOpenThread, className, ...props }, ref) => {
  const [voted, setVoted] = React.useState(false);
  const n = votes + (voted ? 1 : 0);
  return (
    <article ref={ref} className={cn("w-[34rem] max-w-full rounded-2xl border border-border bg-card p-4", className)} {...props}>
      <h3 className="m-0 text-sm font-semibold text-foreground">{question}</h3>
      <div className="mt-3 rounded-2xl bg-muted/60 p-3">
        <p className="m-0 flex flex-wrap items-center gap-2 text-xs text-muted-foreground"><span className="font-medium text-foreground">{author}</span>{accepted && <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 font-medium text-emerald-600"><CheckIcon className="h-3 w-3" />Accepted</span>}</p>
        <p className="m-0 mt-1.5 text-sm leading-relaxed text-foreground">{answer}</p>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button type="button" aria-pressed={voted} aria-label={"Upvote, " + n + " votes"} onClick={() => { setVoted(!voted); onVoteChange?.(!voted); }} className={cn("inline-flex h-11 items-center gap-2 rounded-full border px-4 text-sm font-medium tabular-nums transition-[color,background-color,transform] duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", voted ? "border-transparent bg-primary text-primary-foreground" : "border-border text-foreground [@media(hover:hover)]:hover:bg-muted")}><svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M4 10l4-4 4 4" /></svg>{n}</button>
        <button type="button" onClick={onOpenThread} className="inline-flex h-11 items-center rounded-full px-4 text-sm text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [@media(hover:hover)]:hover:bg-muted">{replyCount !== undefined ? "View thread (" + replyCount + " replies)" : "View thread"}</button>
      </div>
    </article>
  );
});
CommunityAnswerCard.displayName = "CommunityAnswerCard";
export { CommunityAnswerCard };
