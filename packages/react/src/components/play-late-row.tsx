"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PlayLateRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Closing time as written, for example 18:00. */
  closesAt: string;
  /** Time of collection as written. */
  collectedAt: string;
  /** Minutes after closing, from the setting. Zero or less when on time. */
  minutesLate: number;
  /** Minutes in one late block. */
  blockMinutes: number;
  /** Fee for one block. */
  feePerBlock: number;
  /** Currency symbol. */
  currency?: string;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A late collection row. Closing time and collection time, the minutes late and the blocks charged in words (12 min late, 1 block of 15 min), and the fee, or Collected on time with a tick. The frame turns to the warning token when a fee applies. Times, block length and fee are props, nothing is charged. */
const PlayLateRow = React.forwardRef<HTMLDivElement, PlayLateRowProps>(({ closesAt, collectedAt, minutesLate, blockMinutes, feePerBlock, currency = "$", className, ...props }, ref) => {
  const late = minutesLate > 0;
  const blocks = late ? Math.ceil(minutesLate / Math.max(1, blockMinutes)) : 0;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[late ? "warning" : "success"], className)} {...props}>
      <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground"><span>Closes {closesAt}</span><span>Collected {collectedAt}</span></div>
      <p role="status" className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-foreground">{late ? `${minutesLate} min late` : <><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>Collected on time</>}</p>
      {late && <p className="text-xs text-foreground">{plural(blocks, "block")} of {blockMinutes} min, fee {money(blocks * feePerBlock, currency)}</p>}
    </div>
  );
});
PlayLateRow.displayName = "PlayLateRow";

export { PlayLateRow };
