"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PolicyBadge { id: string; label: string; included: boolean; detail?: string }
export interface ReturnPolicyRowProps extends React.HTMLAttributes<HTMLUListElement> {
  policies: readonly PolicyBadge[];
}

/** A row of return policy badges. Included ones carry a tick and the word Included, others a cross and Not included, so the answer never depends on colour. */
const ReturnPolicyRow = React.forwardRef<HTMLUListElement, ReturnPolicyRowProps>(({ policies, className, ...props }, ref) => (
  <ul ref={ref} aria-label="Return policy" className={cn("flex w-full flex-wrap gap-2", className)} {...props}>
    {policies.map((p) => (
      <li key={p.id} className={cn("flex min-h-12 items-center gap-2 rounded-md border px-3 py-2", p.included ? "border-foreground" : "border-dashed border-border")}>
        <svg viewBox="0 0 20 20" aria-hidden className="h-5 w-5 shrink-0 text-foreground" fill="none" stroke="currentColor" strokeWidth="2.2">{p.included ? <path d="M4 10.5l4 4 8-9" /> : <path d="M5 5l10 10M15 5L5 15" />}</svg>
        <span><span className="block text-sm font-medium text-foreground">{p.label}</span><span className="block text-xs text-muted-foreground">{p.included ? "Included" : "Not included"}{p.detail ? `. ${p.detail}` : ""}</span></span>
      </li>
    ))}
  </ul>
));
ReturnPolicyRow.displayName = "ReturnPolicyRow";

export { ReturnPolicyRow };
