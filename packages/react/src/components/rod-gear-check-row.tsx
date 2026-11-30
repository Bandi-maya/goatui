"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RodGearCheckRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Item name, for example Spinning rod. */
  item: string;
  /** What to check, for example Guides clear, reel spools smoothly. */
  detail?: string;
  /** Controlled ready state. */
  ready?: boolean;
  /** Initial ready state when uncontrolled. */
  defaultReady?: boolean;
  /** Called when the ready state changes. */
  onReadyChange?: (ready: boolean) => void;
}

/** A line and rod gear check row. Item and what to check, a state in words (Ready, Not checked) and a Mark as ready toggle with a mark. Controlled or uncontrolled. */
const RodGearCheckRow = React.forwardRef<HTMLDivElement, RodGearCheckRowProps>(({ item, detail, ready, defaultReady = false, onReadyChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultReady);
  const on = ready ?? inner;
  const flip = () => { const n = !on; if (ready === undefined) setInner(n); onReadyChange?.(n); };
  return (
    <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 bg-card p-3", on ? "border-success" : "border-border", className)} {...props}>
      <div className="min-w-[10rem] flex-1"><p className="break-words text-sm font-semibold text-foreground">{item}</p>{detail && <p className="text-xs text-muted-foreground">{detail}</p>}<p role="status" className="mt-0.5 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{on ? "Ready" : "Not checked"}</p></div>
      <button type="button" aria-pressed={on} onClick={flip} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">{on ? "Ready, undo" : "Mark as ready"}</button>
    </div>
  );
});
RodGearCheckRow.displayName = "RodGearCheckRow";

export { RodGearCheckRow };
