"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ring } from "./crm-bits";

export type CallSentiment = "positive" | "neutral" | "mixed" | "negative";
export interface CallNoteCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  heading: string;
  /** Display date and time. */
  when: string;
  minutes?: number;
  attendees?: string[];
  sentiment: CallSentiment;
  /** The note body. Longer notes fold to three lines with a Show more button. */
  note: string;
}

const tone: Record<CallSentiment, { w: string; c: string }> = {
  positive: { w: "Positive", c: "bg-emerald-500/15 text-emerald-800 dark:text-emerald-300" },
  neutral: { w: "Neutral", c: "bg-muted text-muted-foreground" },
  mixed: { w: "Mixed", c: "bg-amber-500/15 text-amber-800 dark:text-amber-300" },
  negative: { w: "Negative", c: "bg-red-500/15 text-red-800 dark:text-red-300" },
};

/** A logged customer call: title, when, who was on it, a one-word read of the mood, and the note. Long notes fold away. */
const CallNoteCard = React.forwardRef<HTMLElement, CallNoteCardProps>(({ heading, when, minutes, attendees, sentiment, note, className, ...props }, ref) => {
  const [open, setOpen] = React.useState(false);
  const id = React.useId();
  const long = note.length > 180;
  return (
    <article ref={ref} className={cn("w-[26rem] max-w-full rounded-3xl border border-border bg-card p-5 text-card-foreground", className)} {...props}>
      <div className="flex items-start justify-between gap-3">
        <h3 className="m-0 min-w-0 text-base font-semibold">{heading}</h3>
        <span className={cn("shrink-0 rounded-full px-3 py-1 text-xs font-medium", tone[sentiment].c)}><span className="sr-only">Sentiment: </span>{tone[sentiment].w}</span>
      </div>
      <p className="m-0 mt-1 text-xs text-muted-foreground">{when}{minutes !== undefined && <> · {minutes} min</>}{attendees && attendees.length > 0 && <> · {attendees.join(", ")}</>}</p>
      <p id={id} className={cn("m-0 mt-3 text-sm leading-relaxed text-foreground", long && !open && "line-clamp-3")}>{note}</p>
      {long && <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} className={cn("mt-1 inline-flex h-11 items-center rounded-full px-3 text-sm font-medium text-muted-foreground [@media(hover:hover)]:hover:bg-muted", ring)}>{open ? "Show less" : "Show more"}</button>}
    </article>
  );
});
CallNoteCard.displayName = "CallNoteCard";
export { CallNoteCard };
