"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type HangarMedicalState = "valid" | "expiring" | "expired";

export interface HangarMedicalRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Certificate as written, for example Class 2 medical. */
  certificate: string;
  /** Valid, expiring or expired, set by the school. */
  state: HangarMedicalState;
  /** Expiry date as written. */
  expiresOn: string;
  /** Days until expiry, from the parent. Negative once past. */
  daysLeft: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A medical certificate row. The certificate with a state in words and a frame from the success, warning and destructive tokens (Valid, Expiring, Expired), the expiry date and the days left worded (Expires in 40 days, Expired 3 days ago). The state is set by the school, nothing is assessed or advised. */
const HangarMedicalRow = React.forwardRef<HTMLDivElement, HangarMedicalRowProps>(({ certificate, state, expiresOn, daysLeft, className, ...props }, ref) => {
  const tone = state === "valid" ? "success" : state === "expiring" ? "warning" : "destructive";
  const abs = Math.abs(daysLeft);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[tone], className)} {...props}>
      <div className="flex items-start justify-between gap-2"><p className="text-sm font-semibold text-foreground">{certificate}</p><p className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{state === "valid" ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : state === "expired" ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : null}{state === "valid" ? "Valid" : state === "expiring" ? "Expiring" : "Expired"}</p></div>
      <p className="text-xs text-muted-foreground">Ends {expiresOn}</p>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{daysLeft >= 0 ? `Expires in ${plural(abs, "day")}` : `Expired ${plural(abs, "day")} ago`}</p>
    </div>
  );
});
HangarMedicalRow.displayName = "HangarMedicalRow";

export { HangarMedicalRow };
