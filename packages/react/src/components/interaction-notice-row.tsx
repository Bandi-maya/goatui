"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface InteractionNoticeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** The two medicines the notice is about. */
  medicines: [string, string];
  /** Short text from the pharmacy system, for example May change how well one of them works. */
  summary: string;
  /** Whether it is worth checking now (true) or just good to know (false). */
  worthChecking: boolean;
  /** Controlled understood state. */
  understood?: boolean;
  /** Initial understood state when uncontrolled. */
  defaultUnderstood?: boolean;
  /** Called when the state changes. */
  onUnderstoodChange?: (understood: boolean) => void;
}

/** An interaction notice row. The two medicines with a plus between them, the summary, a level in words (Worth checking or Good to know) with a warning or info mark, a fixed line that sends the person to the pharmacist, and an Understood button. Controlled or uncontrolled. */
const InteractionNoticeRow = React.forwardRef<HTMLDivElement, InteractionNoticeRowProps>(({ medicines, summary, worthChecking, understood, defaultUnderstood = false, onUnderstoodChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultUnderstood);
  const done = understood ?? inner;
  const flip = () => { const n = !done; if (understood === undefined) setInner(n); onUnderstoodChange?.(n); };
  return (
    <div ref={ref} role="note" className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", worthChecking && !done ? "border-foreground" : "border-border", className)} {...props}>
      <p className={cn("inline-flex items-center gap-1 rounded-md border-2 px-1.5 py-0.5 text-xs font-semibold", worthChecking ? "border-foreground bg-foreground text-background" : "border-dashed border-foreground text-foreground")}>
        <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">{worthChecking ? <path d="M10 3l8 14H2zM10 8v4M10 14.5v.5" /> : <path d="M10 9v5M10 6v.5M3 10a7 7 0 1014 0 7 7 0 00-14 0z" />}</svg>
        {worthChecking ? "Worth checking" : "Good to know"}
      </p>
      <p className="mt-1.5 text-sm font-semibold text-foreground">{medicines[0]} <span className="text-muted-foreground">+</span> {medicines[1]}</p>
      <p className="mt-0.5 break-words text-sm text-foreground">{summary}</p>
      <p className="mt-1 text-xs text-muted-foreground">Ask your pharmacist before changing how you take either one.</p>
      <button type="button" aria-pressed={done} onClick={flip} className="mt-2 min-h-10 shrink-0 rounded-md border-2 border-foreground px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">{done ? "Understood, undo" : "Understood"}</button>
    </div>
  );
});
InteractionNoticeRow.displayName = "InteractionNoticeRow";

export { InteractionNoticeRow };
