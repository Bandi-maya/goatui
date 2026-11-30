"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AnswerRowProps extends React.HTMLAttributes<HTMLElement> {
  author: string;
  posted: string;
  body: string;
  votes: number;
  /** This is the accepted answer. */
  accepted?: boolean;
  /** Shows an Accept button to the asker. */
  canAccept?: boolean;
  onAccept?: () => void;
}

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** An answer with its score and author. The accepted answer has a heavy border, a filled tick and the words Accepted answer. The asker sees an Accept button on the others. */
const AnswerRow = React.forwardRef<HTMLElement, AnswerRowProps>(({ author, posted, body, votes, accepted = false, canAccept = false, onAccept, className, ...props }, ref) => (
  <article ref={ref} aria-label={accepted ? `Accepted answer by ${author}` : `Answer by ${author}`} className={cn("flex w-full max-w-xl gap-3 rounded-md border bg-card p-3", accepted ? "border-2 border-foreground" : "border-border", className)} {...props}>
    <div className="flex w-10 shrink-0 flex-col items-center gap-1">
      <span className="text-base font-semibold tabular-nums text-foreground">{votes}<span className="sr-only"> votes</span></span>
      {accepted ? <span aria-hidden className="flex h-8 w-8 items-center justify-center rounded-full bg-foreground text-background"><svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg></span> : canAccept && <button type="button" aria-label={`Accept answer by ${author}`} onClick={onAccept} className={cn("flex h-8 w-8 items-center justify-center rounded-full border-2 border-border text-muted-foreground hover:border-foreground hover:text-foreground", focus)}><svg viewBox="0 0 20 20" aria-hidden className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg></button>}
    </div>
    <div className="min-w-0 flex-1">
      {accepted && <p className="text-xs font-semibold uppercase tracking-wide text-foreground">Accepted answer</p>}
      <p className="whitespace-pre-line text-sm text-foreground">{body}</p>
      <p className="mt-2 text-xs text-muted-foreground">{author}, {posted}</p>
    </div>
  </article>
));
AnswerRow.displayName = "AnswerRow";

export { AnswerRow };
