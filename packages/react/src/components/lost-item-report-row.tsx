"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LostItemReportRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Item name, for example Black backpack. */
  item: string;
  /** Category text, for example Bags. */
  category?: string;
  /** Controlled reported state. */
  reported?: boolean;
  /** Initial reported state when uncontrolled. */
  defaultReported?: boolean;
  /** Called when the report is sent or withdrawn. */
  onReportedChange?: (reported: boolean) => void;
}

const useSwitch = (value: boolean | undefined, def: boolean, on?: (v: boolean) => void) => {
  const [inner, setInner] = React.useState(def);
  const cur = value ?? inner;
  return [cur, () => { const n = !cur; if (value === undefined) setInner(n); on?.(n); }] as const;
};

/** A report a lost item row. The item and category with a Report lost item button, and the state in words (Not reported yet, Reported as lost) with a mark and a primary frame once reported. Controlled or uncontrolled. Nothing is sent, the parent handles the report. */
const LostItemReportRow = React.forwardRef<HTMLDivElement, LostItemReportRowProps>(({ item, category, reported, defaultReported = false, onReportedChange, className, ...props }, ref) => {
  const [on, flip] = useSwitch(reported, defaultReported, onReportedChange);
  return (
    <div ref={ref} className={cn("flex flex-wrap items-center gap-3 w-full max-w-md rounded-md border-2 bg-card p-3", on ? "border-primary" : "border-border", className)} {...props}>
      <div className="min-w-[10rem] flex-1"><p className="break-words text-sm font-semibold text-foreground">{item}</p>{category && <p className="text-xs text-muted-foreground">{category}</p>}<p role="status" className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{on ? "Reported as lost" : "Not reported yet"}</p></div>
      <button type="button" aria-pressed={on} onClick={flip} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">{on ? "Withdraw report" : "Report lost item"}</button>
    </div>
  );
});
LostItemReportRow.displayName = "LostItemReportRow";

export { LostItemReportRow };
