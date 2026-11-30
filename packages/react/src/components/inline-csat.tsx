"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface InlineCsatProps extends Omit<React.HTMLAttributes<HTMLElement>, "onSubmit"> {
  question?: string;
  /** Called with the score from 1 to 5 and a comment when finished. */
  onRate?: (value: { score: number; comment: string }) => void;
}

const words = ["Very bad", "Bad", "Okay", "Good", "Very good"];

/** A one line satisfaction survey sitting at the end of a ticket. Scores of 3 or less ask what went wrong before finishing. */
const InlineCsat = React.forwardRef<HTMLElement, InlineCsatProps>(({ question = "How was your support today?", onRate, className, ...props }, ref) => {
  const [score, setScore] = React.useState(0);
  const [comment, setComment] = React.useState("");
  const [done, setDone] = React.useState(false);
  const id = React.useId();
  const finish = (s: number, c: string) => { setDone(true); onRate?.({ score: s, comment: c.trim() }); };
  const pick = (s: number) => { setScore(s); if (s > 3) finish(s, ""); };
  if (done) return <section ref={ref} className={cn("w-[34rem] max-w-full rounded-2xl bg-muted px-4 py-3", className)} {...props}><p role="status" className="m-0 text-sm text-foreground">Thanks. You rated us {words[score - 1].toLowerCase()}.</p></section>;
  return (
    <section ref={ref} aria-label="Satisfaction survey" className={cn("w-[34rem] max-w-full rounded-2xl bg-muted px-4 py-3", className)} {...props}>
      <p id={id} className="m-0 text-sm font-medium text-foreground">{question}</p>
      <div role="radiogroup" aria-labelledby={id} className="mt-2 flex flex-wrap gap-2">
        {words.map((w, i) => <button key={w} type="button" role="radio" aria-checked={score === i + 1} onClick={() => pick(i + 1)} className={cn("inline-flex h-11 items-center rounded-full border px-4 text-sm transition-[color,background-color,transform] duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", score === i + 1 ? "border-transparent bg-primary text-primary-foreground" : "border-border bg-background text-foreground")}>{w}</button>)}
      </div>
      {score > 0 && score <= 3 && (
        <div className="mt-3 flex flex-wrap gap-2">
          <label htmlFor={id + "c"} className="sr-only">What went wrong?</label>
          <input id={id + "c"} value={comment} onChange={(e) => setComment(e.target.value)} placeholder="What went wrong?" className="h-11 min-w-0 flex-1 basis-48 rounded-full border border-border bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
          <button type="button" onClick={() => finish(score, comment)} className="inline-flex h-11 items-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground transition-transform duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Send</button>
        </div>
      )}
    </section>
  );
});
InlineCsat.displayName = "InlineCsat";
export { InlineCsat };
