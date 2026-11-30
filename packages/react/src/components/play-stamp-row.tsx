"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PlayStampRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Stamps on the card. */
  total: number;
  /** Stamps collected. */
  stamped: number;
  /** Reward as written, for example a free session. */
  reward: string;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A stamp card row. A grid of round stamp cells, collected ones solid with a tick and the rest dashed, and a line in words (6 of 10 stamps, 4 to go for a free session, or Card full, a free session is yours). The counts and the reward are props, nothing is redeemed. */
const PlayStampRow = React.forwardRef<HTMLDivElement, PlayStampRowProps>(({ total, stamped, reward, className, ...props }, ref) => {
  const left = Math.max(0, total - stamped);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="grid grid-cols-5 gap-2">
        {Array.from({ length: total }, (_, i) => (
          <li key={i} className={cn("flex h-9 items-center justify-center rounded-full border-2", i < stamped ? "border-foreground bg-foreground text-background" : "border-dashed border-border bg-card text-muted-foreground")}>{i < stamped ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <span className="text-xs">{i + 1}</span>}<span className="sr-only">{i < stamped ? "stamped" : "empty"}</span></li>
        ))}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{left === 0 ? `Card full, ${reward} is yours` : `${stamped} of ${plural(total, "stamp")}, ${left} to go for ${reward}`}</p>
    </div>
  );
});
PlayStampRow.displayName = "PlayStampRow";

export { PlayStampRow };
