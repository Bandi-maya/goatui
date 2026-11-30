"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DuplicateSuggestion { id: string; title: string; votes: number; answered?: boolean }

export interface DuplicateQuestionBannerProps extends React.HTMLAttributes<HTMLElement> {
  suggestions: readonly DuplicateSuggestion[];
  onOpen?: (id: string) => void;
  onDismiss?: () => void;
  /** Called by the Ask anyway button. */
  onAskAnyway?: () => void;
}

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** A banner shown while someone types a question, listing similar ones. It announces politely, each link says its votes and whether it has an accepted answer, and the writer can dismiss it or ask anyway. */
const DuplicateQuestionBanner = React.forwardRef<HTMLElement, DuplicateQuestionBannerProps>(({ suggestions, onOpen, onDismiss, onAskAnyway, className, ...props }, ref) => {
  if (suggestions.length === 0) return null;
  return (
    <section ref={ref} role="status" aria-live="polite" aria-label="Similar questions" className={cn("w-full max-w-xl rounded-md border-2 border-foreground bg-card p-3", className)} {...props}>
      <div className="flex items-start gap-2">
        <p className="flex-1 text-sm font-semibold text-foreground">{suggestions.length === 1 ? "1 similar question exists" : `${suggestions.length} similar questions exist`}. Check before you post.</p>
        {onDismiss && <button type="button" aria-label="Dismiss similar questions" onClick={onDismiss} className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border text-foreground", focus)}><svg viewBox="0 0 20 20" aria-hidden className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M5 5l10 10M15 5L5 15" /></svg></button>}
      </div>
      <ul className="mt-2 flex flex-col gap-1">
        {suggestions.map((s) => (
          <li key={s.id}>
            <button type="button" onClick={() => onOpen?.(s.id)} className={cn("flex min-h-10 w-full items-center gap-2 rounded-md border border-border px-2 py-1 text-left text-sm text-foreground hover:bg-muted", focus)}>
              <span className="min-w-0 flex-1 truncate underline underline-offset-2">{s.title}</span>
              <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{s.votes} votes{s.answered ? ", answered" : ""}</span>
            </button>
          </li>
        ))}
      </ul>
      {onAskAnyway && <button type="button" onClick={onAskAnyway} className={cn("mt-2 min-h-9 rounded-md px-1 text-sm font-semibold text-foreground underline underline-offset-2", focus)}>None of these, ask anyway</button>}
    </section>
  );
});
DuplicateQuestionBanner.displayName = "DuplicateQuestionBanner";

export { DuplicateQuestionBanner };
