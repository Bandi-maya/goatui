"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "./trust-icons";

export interface ArticleHelpfulVoteProps extends Omit<React.HTMLAttributes<HTMLElement>, "onSubmit"> {
  reasons?: string[];
  /** Called once with the vote, and for a No vote the reason and note. */
  onVote?: (value: { helpful: boolean; reason?: string; note?: string }) => void;
}

const btn = "inline-flex h-11 items-center rounded-full border px-5 text-sm font-medium transition-[color,background-color,transform] duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

/** "Was this article helpful?" Yes finishes at once. No asks why with reason chips and a note, then finishes. */
const ArticleHelpfulVote = React.forwardRef<HTMLElement, ArticleHelpfulVoteProps>(({ reasons = ["Out of date", "Hard to follow", "Missing steps", "Not what I needed"], onVote, className, ...props }, ref) => {
  const [step, setStep] = React.useState<"ask" | "why" | "done">("ask");
  const [reason, setReason] = React.useState("");
  const [note, setNote] = React.useState("");
  const id = React.useId();
  return (
    <section ref={ref} aria-label="Article feedback" className={cn("w-[30rem] max-w-full rounded-2xl border border-border bg-card p-4", className)} {...props}>
      {step === "done" ? <p role="status" className="m-0 flex items-center gap-2 text-sm font-medium text-foreground"><span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-white"><CheckIcon className="h-3.5 w-3.5" /></span>Thanks for the feedback.</p> : (
        <>
          <p id={id} className="m-0 text-sm font-semibold text-foreground">{step === "ask" ? "Was this article helpful?" : "What went wrong?"}</p>
          {step === "ask" ? (
            <div className="mt-3 flex gap-2"><button type="button" onClick={() => { setStep("done"); onVote?.({ helpful: true }); }} className={cn(btn, "border-border text-foreground [@media(hover:hover)]:hover:bg-muted")}>Yes</button><button type="button" onClick={() => setStep("why")} className={cn(btn, "border-border text-foreground [@media(hover:hover)]:hover:bg-muted")}>No</button></div>
          ) : (
            <div className="mt-3">
              <div role="radiogroup" aria-labelledby={id} className="flex flex-wrap gap-2">{reasons.map((r) => <button key={r} type="button" role="radio" aria-checked={reason === r} onClick={() => setReason(r)} className={cn(btn, reason === r ? "border-transparent bg-primary text-primary-foreground" : "border-border text-foreground")}>{r}</button>)}</div>
              <label htmlFor={id + "n"} className="sr-only">Add a note</label>
              <textarea id={id + "n"} rows={2} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Anything else? (optional)" className="mt-3 block w-full min-w-0 resize-none rounded-2xl border border-border bg-background p-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
              <button type="button" disabled={!reason} onClick={() => { setStep("done"); onVote?.({ helpful: false, reason, note: note.trim() || undefined }); }} className={cn(btn, "mt-3 border-transparent bg-primary text-primary-foreground disabled:opacity-50")}>Send</button>
            </div>
          )}
        </>
      )}
    </section>
  );
});
ArticleHelpfulVote.displayName = "ArticleHelpfulVote";
export { ArticleHelpfulVote };
