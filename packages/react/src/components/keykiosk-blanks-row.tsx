"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KeykioskBlanksRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Key blanks in stock by profile. */
  blanks: KeykioskBlank[];
  /** Stock at or under this count is marked low. Defaults to 5. */
  low?: number;
}

export interface KeykioskBlank {
  id: string;
  /** Profile as written. */
  label: string;
  /** Blanks in stock. */
  count: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A key blanks row. A chip for each profile with its count, dashed with the word low when the count is at or under the low mark, and a line in words (Blanks 3 profiles, 1 low, 84 in all). Counts and the low mark are props from the desk, nothing is advised. */
const KeykioskBlanksRow = React.forwardRef<HTMLDivElement, KeykioskBlanksRowProps>(({ blanks, low = 5, className, ...props }, ref) => {
  const total = blanks.reduce((a, b) => a + b.count, 0);
  const nLow = blanks.filter((b) => b.count <= low).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-2">{blanks.map((b) => (<li key={b.id} className={cn("flex items-center gap-1.5 rounded-md border-2 border-foreground px-2 py-1 text-xs font-bold tabular-nums", b.count <= low ? "border-dashed text-foreground" : "bg-foreground text-background")}><span>{b.label}</span><span>{b.count}</span>{b.count <= low ? <span>low</span> : null}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{blanks.length === 0 ? "Blanks none in stock" : `Blanks ${plural(blanks.length, "profile")}, ${nLow} low, ${total} in all`}</p>
    </div>
  );
});
KeykioskBlanksRow.displayName = "KeykioskBlanksRow";

export { KeykioskBlanksRow };
