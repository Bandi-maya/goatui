"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ShotListItemRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Shot description. */
  shot: string;
  /** Shot number. */
  number: number;
  /** Detail text, for example 35 mm, window light. */
  detail?: string;
  /** Whether the client marked it a must-have. */
  mustHave?: boolean;
  /** Controlled captured state. */
  captured?: boolean;
  /** Initial captured state when uncontrolled. */
  defaultCaptured?: boolean;
  /** Called when the captured state changes. */
  onCapturedChange?: (captured: boolean) => void;
}

/** A shot list item row. Number, the shot with detail, a Must have mark in words, a checkbox button and a state in words (Captured, To shoot). Controlled or uncontrolled. */
const ShotListItemRow = React.forwardRef<HTMLDivElement, ShotListItemRowProps>(({ shot, number, detail, mustHave, captured, defaultCaptured = false, onCapturedChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultCaptured);
  const on = captured ?? inner;
  const flip = () => { const n = !on; if (captured === undefined) setInner(n); onCapturedChange?.(n); };
  return (
    <div ref={ref} className={cn("flex w-full max-w-md items-center gap-3 rounded-md border-2 bg-card p-2.5", on ? "border-success" : mustHave ? "border-primary" : "border-border", className)} {...props}>
      <button type="button" role="checkbox" aria-checked={on} aria-label={`Shot ${number}, ${on ? "captured" : "to shoot"}`} onClick={flip} className={cn("flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", on ? "border-success bg-success text-background" : "border-foreground bg-card")}>
        {on && <svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}
      </button>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-semibold text-foreground"><span className="tabular-nums text-muted-foreground">{number}.</span> {shot}</p>
        {detail && <p className="text-xs text-muted-foreground">{detail}</p>}
        {mustHave && <p className="mt-0.5 inline-flex rounded-md border-2 border-primary px-1.5 text-[11px] font-semibold text-foreground">Must have</p>}
      </div>
      <p role="status" className="shrink-0 whitespace-nowrap text-xs font-semibold text-foreground">{on ? "Captured" : "To shoot"}</p>
    </div>
  );
});
ShotListItemRow.displayName = "ShotListItemRow";

export { ShotListItemRow };
