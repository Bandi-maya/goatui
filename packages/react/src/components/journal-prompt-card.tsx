"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface JournalPromptCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Prompts to cycle through with Another prompt. */
  prompts: readonly string[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (text: string) => void;
  onSave?: (text: string, prompt: string) => void;
}

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** A writing prompt with a text area, a live word count, a button for another prompt and a Save button that stays off until something is written. */
const JournalPromptCard = React.forwardRef<HTMLDivElement, JournalPromptCardProps>(({ prompts, value, defaultValue = "", onValueChange, onSave, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultValue), text = value ?? inner, [i, setI] = React.useState(0), id = React.useId();
  const prompt = prompts[i % Math.max(prompts.length, 1)] ?? "", words = text.trim() ? text.trim().split(/\s+/).length : 0;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-start justify-between gap-2">
        <label htmlFor={id} className="text-sm font-semibold text-foreground">{prompt}</label>
        {prompts.length > 1 && <button type="button" onClick={() => setI(i + 1)} className={cn("min-h-10 shrink-0 rounded-md px-2 text-sm text-foreground underline underline-offset-2", focus)}>Another prompt</button>}
      </div>
      <textarea id={id} value={text} rows={4} onChange={(e) => { setInner(e.target.value); onValueChange?.(e.target.value); }} className={cn("mt-2 w-full resize-y rounded-md border-2 border-border bg-background p-2 text-sm text-foreground placeholder:text-muted-foreground", focus)} placeholder="Write a few lines" />
      <div className="mt-2 flex items-center justify-between gap-2">
        <p className="text-xs tabular-nums text-muted-foreground" aria-live="polite">{words} word{words === 1 ? "" : "s"}</p>
        <button type="button" disabled={words === 0} onClick={() => onSave?.(text, prompt)} className={cn("min-h-10 rounded-md border-2 border-foreground bg-foreground px-4 text-sm font-semibold text-background disabled:border-border disabled:bg-transparent disabled:text-muted-foreground", focus)}>Save entry</button>
      </div>
    </div>
  );
});
JournalPromptCard.displayName = "JournalPromptCard";

export { JournalPromptCard };
