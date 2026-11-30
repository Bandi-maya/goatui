"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GroupWaiverStatusRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Group or booking name. */
  group: string;
  /** Waivers signed. */
  signed: number;
  /** Waivers needed. */
  total: number;
  /** Names still to sign. */
  pending?: string[];
}

/** A group waiver status row. Group, signed over needed with a bar, a state in words (All 8 signed, 5 of 8 signed, None signed) with a frame from the success, warning and destructive tokens, and the names still to sign. */
const GroupWaiverStatusRow = React.forwardRef<HTMLDivElement, GroupWaiverStatusRowProps>(({ group, signed, total, pending, className, ...props }, ref) => {
  const s = Math.max(0, Math.min(total, signed)), pct = total > 0 ? (s / total) * 100 : 0;
  const all = total > 0 && s === total, none = s === 0;
  const word = all ? `All ${total} signed` : none ? "None signed" : `${s} of ${total} signed`;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", all ? "border-success" : none ? "border-destructive" : "border-warning", className)} {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="break-words text-sm font-semibold text-foreground">{group}</p><p className="text-sm font-semibold text-foreground">{s} of {total}</p></div>
      <div aria-hidden className="mt-1.5 h-2 w-full overflow-hidden rounded-md bg-muted"><div className="h-full bg-foreground" style={{ width: `${pct}%` }} /></div>
      <p role="status" className="mt-1.5 text-xs font-semibold text-foreground">{word}</p>
      {pending && pending.length > 0 && !all && <p className="text-xs text-muted-foreground">Still to sign: {pending.join(", ")}</p>}
    </div>
  );
});
GroupWaiverStatusRow.displayName = "GroupWaiverStatusRow";

export { GroupWaiverStatusRow };
