"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface EscalationBannerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Level the ticket moved to, such as "Tier 2". */
  level: string;
  by: string;
  reason: string;
  onAcknowledge?: () => void;
}

/** A banner shown on an escalated ticket. It names the level, who escalated and why, and one press acknowledges it. */
const EscalationBanner = React.forwardRef<HTMLDivElement, EscalationBannerProps>(({ level, by, reason, onAcknowledge, className, ...props }, ref) => {
  const [ack, setAck] = React.useState(false);
  return (
    <div ref={ref} role="status" className={cn("flex w-[34rem] max-w-full flex-wrap items-center gap-3 rounded-2xl border px-4 py-3", ack ? "border-border bg-muted" : "border-red-500/40 bg-red-500/10", className)} {...props}>
      <div className="min-w-0 flex-1 basis-56">
        <p className="m-0 text-sm font-semibold text-foreground">{ack ? "Escalation acknowledged" : "Escalated to " + level}</p>
        <p className="m-0 mt-0.5 text-xs text-muted-foreground">{by} said: {reason}</p>
      </div>
      {!ack && <button type="button" onClick={() => { setAck(true); onAcknowledge?.(); }} className="inline-flex h-11 items-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground transition-transform duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Acknowledge</button>}
    </div>
  );
});
EscalationBanner.displayName = "EscalationBanner";
export { EscalationBanner };
