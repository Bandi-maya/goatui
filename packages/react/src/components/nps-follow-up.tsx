"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface NpsFollowUpProps extends Omit<React.HTMLAttributes<HTMLElement>, "onSubmit"> {
  question?: string;
  lowLabel?: string;
  highLabel?: string;
  onSubmitScore?: (value: { score: number; comment: string }) => void;
}

const promptFor = (s: number) => (s <= 6 ? "What went wrong?" : s <= 8 ? "What could we do better?" : "What do you like most?");

/** A 0 to 10 likelihood scale. Picking a score opens a follow-up whose question depends on the band: 0 to 6, 7 to 8, 9 to 10. */
const NpsFollowUp = React.forwardRef<HTMLElement, NpsFollowUpProps>(({ question = "How likely are you to recommend us?", lowLabel = "Not likely", highLabel = "Very likely", onSubmitScore, className, ...props }, ref) => {
  const [score, setScore] = React.useState<number | null>(null);
  const [comment, setComment] = React.useState("");
  const [sent, setSent] = React.useState(false);
  const id = React.useId();
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const key = (e: React.KeyboardEvent, i: number) => { const d = e.key === "ArrowRight" || e.key === "ArrowUp" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowDown" ? -1 : 0; if (!d) return; e.preventDefault(); const n = Math.min(Math.max(i + d, 0), 10); setScore(n); refs.current[n]?.focus(); };
  if (sent) return <section ref={ref} className={cn("w-[30rem] max-w-full rounded-2xl border border-border bg-card p-4", className)} {...props}><p role="status" className="m-0 text-sm font-medium text-foreground">Thanks, your score of {score} was sent.</p></section>;
  return (
    <section ref={ref} aria-label="Recommendation survey" className={cn("w-[30rem] max-w-full rounded-2xl border border-border bg-card p-4", className)} {...props}>
      <h3 id={id} className="m-0 text-sm font-semibold text-foreground">{question}</h3>
      <div role="radiogroup" aria-labelledby={id} className="mt-3 flex flex-wrap gap-1.5">
        {Array.from({ length: 11 }, (_, i) => <button key={i} ref={(el) => { refs.current[i] = el; }} type="button" role="radio" aria-checked={score === i} tabIndex={score === i || (score === null && i === 0) ? 0 : -1} onKeyDown={(e) => key(e, i)} onClick={() => setScore(i)} className={cn("inline-flex h-11 w-11 items-center justify-center rounded-full border text-sm font-medium tabular-nums transition-[color,background-color,transform] duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", score === i ? "border-transparent bg-primary text-primary-foreground" : "border-border text-foreground [@media(hover:hover)]:hover:bg-muted")}>{i}</button>)}
      </div>
      <div className="mt-1 flex justify-between text-xs text-muted-foreground"><span>{lowLabel}</span><span>{highLabel}</span></div>
      {score !== null && (
        <div className="mt-4">
          <label htmlFor={id + "c"} className="text-sm font-medium text-foreground">{promptFor(score)}</label>
          <textarea id={id + "c"} rows={3} value={comment} onChange={(e) => setComment(e.target.value)} className="mt-1 block w-full min-w-0 resize-y rounded-2xl border border-border bg-background p-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
          <button type="button" onClick={() => { setSent(true); onSubmitScore?.({ score, comment: comment.trim() }); }} className="mt-3 inline-flex h-11 items-center rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-transform duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Send</button>
        </div>
      )}
    </section>
  );
});
NpsFollowUp.displayName = "NpsFollowUp";
export { NpsFollowUp };
