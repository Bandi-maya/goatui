"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FreshnessGuaranteeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Hours after pickup the guarantee holds. */
  hours: number;
  /** Whether a claim has been sent. */
  claimed?: boolean;
  /** Called when Report a problem is pressed. */
  onClaim?: () => void;
}

/** A freshness guarantee row. A shield mark, the promise in words with its time window, and a Report a problem button. After a claim it reads Claim sent and the button goes away. */
const FreshnessGuaranteeRow = React.forwardRef<HTMLDivElement, FreshnessGuaranteeRowProps>(({ hours, claimed, onClaim, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 p-3", claimed ? "border-dashed border-foreground" : "border-border", "bg-card", className)} {...props}>
    <svg aria-hidden viewBox="0 0 20 20" className="h-6 w-6 shrink-0 text-foreground" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 2l7 2.5v5c0 4.2-2.8 7-7 8.5-4.2-1.5-7-4.3-7-8.5v-5z" /><path d="M6.8 10l2.4 2.4 4-4.8" /></svg>
    <div className="min-w-[10rem] flex-1">
      <p className="text-sm font-semibold text-foreground">Fresh or your money back</p>
      <p role="status" className="text-xs text-muted-foreground">{claimed ? "Claim sent. The farmer will reply today." : `Tell us within ${hours} hours of pickup.`}</p>
    </div>
    {!claimed && <button type="button" onClick={onClaim} className="min-h-10 shrink-0 rounded-md border-2 border-foreground px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">Report a problem</button>}
  </div>
));
FreshnessGuaranteeRow.displayName = "FreshnessGuaranteeRow";

export { FreshnessGuaranteeRow };
