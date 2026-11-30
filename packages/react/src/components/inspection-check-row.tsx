"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type InspectionResult = "pass" | "fail" | "na" | "open";

export interface InspectionCheckRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Check text, for example Fridge at or below 5 C. */
  check: string;
  /** Section or code, for example Cold storage. */
  area?: string;
  result?: InspectionResult;
  defaultResult?: InspectionResult;
  onResultChange?: (result: InspectionResult) => void;
}

const OPTS: { v: Exclude<InspectionResult, "open">; label: string }[] = [{ v: "pass", label: "Pass" }, { v: "fail", label: "Fail" }, { v: "na", label: "N/A" }];

/** A health inspection checklist row. The check, its area, and a Pass, Fail, N/A radio group. Pressing the chosen one clears it back to Not checked. Fail adds a heavy dashed border and a mark. */
const InspectionCheckRow = React.forwardRef<HTMLDivElement, InspectionCheckRowProps>(({ check, area, result, defaultResult = "open", onResultChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultResult), cur = result ?? inner;
  const pick = (v: InspectionResult) => { const n = cur === v ? "open" : v; setInner(n); onResultChange?.(n); };
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border p-3", cur === "fail" ? "border-2 border-dashed border-foreground" : "border-border", className)} {...props}>
      <p className="text-sm font-semibold text-foreground">{cur === "fail" && <span aria-hidden className="mr-1 rounded-md bg-foreground px-1 text-background">!</span>}{check}</p>
      <p className="text-xs text-muted-foreground">{area ? `${area}, ` : ""}{cur === "open" ? "Not checked" : cur === "na" ? "Not applicable" : cur === "pass" ? "Passed" : "Failed"}</p>
      <div role="radiogroup" aria-label={`Result for ${check}`} className="mt-2 grid grid-cols-3 gap-1">{OPTS.map((o) => <button key={o.v} type="button" role="radio" aria-checked={cur === o.v} onClick={() => pick(o.v)} className={cn("min-h-10 rounded-md border-2 border-foreground text-sm font-semibold", cur === o.v ? "bg-foreground text-background" : "text-foreground", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}>{o.label}</button>)}</div>
    </div>
  );
});
InspectionCheckRow.displayName = "InspectionCheckRow";

export { InspectionCheckRow };
