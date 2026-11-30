"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type MolarConsentState = "signed" | "pending" | "declined";

export interface MolarConsent {
  id: string;
  /** Consent as written, for example X-rays. */
  label: string;
  /** Signed, pending or declined. */
  state: MolarConsentState;
  /** Date as written, shown when signed or declined. */
  on?: string;
}

export interface MolarConsentRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Consents for the visit. */
  consents: MolarConsent[];
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const WORD: Record<MolarConsentState, string> = { signed: "Signed", pending: "Waiting for signature", declined: "Declined" };

/** A consents row. Each consent with its state in words (Signed, Waiting for signature, Declined) and the date, a tick when signed, a cross when declined and a dashed outline while waiting. A line counts them (1 of 3 consents signed). States are set by the front desk, nothing is advised. */
const MolarConsentRow = React.forwardRef<HTMLDivElement, MolarConsentRowProps>(({ consents, className, ...props }, ref) => {
  const n = consents.filter((c) => c.state === "signed").length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-1">
        {consents.map((c) => (
          <li key={c.id} className={cn("flex items-center justify-between gap-2 rounded-md border-2 px-2 py-1 text-xs text-foreground", FRAME[c.state === "signed" ? "success" : c.state === "declined" ? "warning" : "plain"], c.state === "pending" && "border-dashed")}><span className="text-sm font-semibold">{c.label}</span><span className="inline-flex items-center gap-1 font-semibold">{c.state === "signed" ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : c.state === "declined" ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : null}{WORD[c.state]}{c.on ? `, ${c.on}` : ""}</span></li>
        ))}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{n} of {consents.length} consents signed</p>
    </div>
  );
});
MolarConsentRow.displayName = "MolarConsentRow";

export { MolarConsentRow };
