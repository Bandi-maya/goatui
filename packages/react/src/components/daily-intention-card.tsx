"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DailyIntentionCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Date or day text shown on the card. */
  date: string;
  intention?: string;
  defaultIntention?: string;
  onIntentionChange?: (text: string) => void;
  kept?: boolean;
  defaultKept?: boolean;
  onKeptChange?: (kept: boolean) => void;
}

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** One intention for the day. With nothing set it shows a field and a Set intention button. Once set it shows the sentence, an Edit button and a Kept it checkbox for the evening, with the state in words. */
const DailyIntentionCard = React.forwardRef<HTMLDivElement, DailyIntentionCardProps>(({ date, intention, defaultIntention = "", onIntentionChange, kept, defaultKept = false, onKeptChange, className, ...props }, ref) => {
  const [text, setText] = React.useState(intention ?? defaultIntention), [draft, setDraft] = React.useState(text), [edit, setEdit] = React.useState(!(intention ?? defaultIntention)), [k, setK] = React.useState(defaultKept);
  const cur = intention ?? text, isKept = kept ?? k, id = React.useId();
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", isKept && !edit && "border-foreground", className)} {...props}>
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{date}</p>
      {edit ? (
        <form className="mt-1" onSubmit={(e) => { e.preventDefault(); if (!draft.trim()) return; setText(draft.trim()); setEdit(false); onIntentionChange?.(draft.trim()); }}>
          <label htmlFor={id} className="text-sm font-semibold text-foreground">Today I will</label>
          <div className="mt-1.5 flex gap-2"><input id={id} value={draft} onChange={(e) => setDraft(e.target.value)} className={cn("min-h-10 min-w-0 flex-1 rounded-md border-2 border-border bg-background px-2 text-sm text-foreground placeholder:text-muted-foreground", focus)} placeholder="Walk before lunch" /><button type="submit" disabled={!draft.trim()} className={cn("min-h-10 rounded-md border-2 border-foreground bg-foreground px-3 text-sm font-semibold text-background disabled:border-border disabled:bg-transparent disabled:text-muted-foreground", focus)}>Set intention</button></div>
        </form>
      ) : (
        <>
          <p className={cn("mt-1 break-words text-base font-semibold text-foreground", isKept && "line-through decoration-2")}>Today I will {cur}</p>
          <div className="mt-2 flex items-center justify-between gap-2">
            <label className="flex min-h-10 cursor-pointer items-center gap-2 text-sm text-foreground">
              <input type="checkbox" checked={isKept} onChange={() => { setK(!isKept); onKeptChange?.(!isKept); }} className="peer sr-only" />
              <span aria-hidden className="flex h-6 w-6 items-center justify-center rounded-md border-2 border-foreground peer-checked:bg-foreground peer-checked:text-background peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background">{isKept && <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}</span>
              {isKept ? "Kept it" : "Mark as kept"}
            </label>
            <button type="button" onClick={() => { setDraft(cur); setEdit(true); }} className={cn("min-h-10 rounded-md px-2 text-sm text-foreground underline underline-offset-2", focus)}>Edit</button>
          </div>
        </>
      )}
    </div>
  );
});
DailyIntentionCard.displayName = "DailyIntentionCard";

export { DailyIntentionCard };
