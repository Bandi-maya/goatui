"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type HearWaxResult = "clear" | "some" | "blocked";

export interface HearWaxCheck {
  id: string;
  /** Ear, for example Left ear. */
  ear: string;
  /** Result of the check, set by the clinic. */
  result: HearWaxResult;
  /** Date of the check as written. */
  checkedOn?: string;
}

export interface HearWaxRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** One check per ear. */
  checks: HearWaxCheck[];
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const WAX: Record<HearWaxResult, { word: string; tone: keyof typeof FRAME; mark: string }> = {
  clear: { word: "Clear", tone: "plain", mark: "M4 10.5l4 4 8-9" },
  some: { word: "Some wax", tone: "warning", mark: "M5 10h10" },
  blocked: { word: "Blocked", tone: "destructive", mark: "M5 5l10 10M15 5L5 15" },
};

/** A wax check row. One tile per ear with the result the clinic recorded in words and a mark (tick for Clear, dash for Some wax, cross for Blocked), a frame from the plain, warning and destructive tokens and the check date. A line counts the clear ears. Results are props, nothing is examined here. */
const HearWaxRow = React.forwardRef<HTMLDivElement, HearWaxRowProps>(({ checks, className, ...props }, ref) => {
  const clear = checks.filter((c) => c.result === "clear").length;
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <ul className="grid grid-cols-2 gap-2">
        {checks.map((c) => { const w = WAX[c.result]; return (
          <li key={c.id} className={cn("rounded-md border-2 bg-card p-3", FRAME[w.tone])}>
            <p className="text-xs text-muted-foreground">{c.ear}</p>
            <p className="mt-1 flex items-center gap-1 text-sm font-semibold text-foreground"><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d={w.mark} /></svg>{w.word}</p>
            {c.checkedOn && <p className="text-xs text-muted-foreground">Checked {c.checkedOn}</p>}
          </li>); })}
      </ul>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{clear} of {checks.length} {checks.length === 1 ? "ear" : "ears"} clear</p>
    </div>
  );
});
HearWaxRow.displayName = "HearWaxRow";

export { HearWaxRow };
