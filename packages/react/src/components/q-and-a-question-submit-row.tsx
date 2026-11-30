"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface QAndAQuestionSubmitRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  label?: string;
  placeholder?: string;
  maxLength?: number;
  onSubmitQuestion?: (question: string) => void;
}

/** Q and A question submit row: an input for a question to the author, with a character count and a submit button. */
export const QAndAQuestionSubmitRow = React.forwardRef<HTMLDivElement, QAndAQuestionSubmitRowProps>(function QAndAQuestionSubmitRow(
  { className, label = "Ask the author", placeholder = "Type your question", maxLength = 140, onSubmitQuestion, id, ...props }, ref
) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const [text, setText] = React.useState("");
  const [sent, setSent] = React.useState(false);
  const empty = text.trim().length === 0;
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <label htmlFor={inputId} className="block text-sm font-medium text-foreground">{label}</label>
        <input id={inputId} value={text} maxLength={maxLength} placeholder={placeholder} onChange={(e) => { setText(e.target.value); setSent(false); }} className={cn("mt-1 w-full rounded-md border border-border bg-background px-2.5 py-1.5 text-sm text-foreground placeholder:text-muted-foreground", FOCUS_RING)} />
        <p className="mt-1 text-xs tabular-nums text-muted-foreground">{sent ? "Question sent" : `${text.length} of ${maxLength}`}</p>
      </div>
      <button type="button" disabled={empty} onClick={() => { onSubmitQuestion?.(text.trim()); setSent(true); setText(""); }} className={cn("shrink-0 self-start rounded-md border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-medium text-primary transition-colors duration-150 ease-out motion-reduce:transition-none disabled:opacity-50", FOCUS_RING)}>Submit</button>
    </div>
  );
});
