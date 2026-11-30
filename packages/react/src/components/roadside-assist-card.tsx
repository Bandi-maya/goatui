"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface RoadsideAssistCardProps extends React.HTMLAttributes<HTMLDivElement> {
  provider?: string;
  plan?: string;
  etaMin?: number;
  phone?: string;
  onCall?: () => void;
}

/** Roadside assistance card: provider, plan, ETA and a call action. */
export const RoadsideAssistCard = React.forwardRef<HTMLDivElement, RoadsideAssistCardProps>(function RoadsideAssistCard(
  { className, provider = "Allianz Roadside", plan = "24x7 towing + jumpstart", etaMin = 35, phone = "1800-419-9900", onCall, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-xl border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="min-w-0 break-words text-sm font-semibold text-foreground">{provider}</p>
        {typeof etaMin === "number" && <span className="shrink-0 text-xs tabular-nums text-muted-foreground">~{etaMin} min away</span>}
      </div>
      <p className="mt-0.5 break-words text-xs text-muted-foreground">{plan}</p>
      {onCall && (
        <button type="button" onClick={onCall} className={cn("mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-3 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90", FOCUS_RING)}>
          Call {phone}
        </button>
      )}
    </div>
  );
});
