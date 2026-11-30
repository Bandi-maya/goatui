"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface InsuranceCopay {
  label: string;
  amount: string;
}

export interface InsuranceCardProps extends React.HTMLAttributes<HTMLDivElement> {
  provider?: string;
  plan?: string;
  memberName?: string;
  memberId?: string;
  groupNumber?: string;
  /** Preformatted, e.g. "Jan 2027". */
  validThrough?: string;
  copays?: InsuranceCopay[];
}

/** Insurance member card: provider, member details and copay summary. */
export const InsuranceCard = React.forwardRef<HTMLDivElement, InsuranceCardProps>(function InsuranceCard(
  { className, provider, plan, memberName, memberId, groupNumber, validThrough, copays = [], ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-xl border border-border bg-card p-5 text-card-foreground", className)} {...props}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-foreground">{provider}</p>
          {plan && <p className="truncate text-xs text-muted-foreground">{plan}</p>}
        </div>
        {validThrough && <p className="shrink-0 text-xs tabular-nums text-muted-foreground">Valid through {validThrough}</p>}
      </div>
      <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
        {memberName && <div><dt className="text-xs text-muted-foreground">Member</dt><dd className="font-medium text-foreground break-words">{memberName}</dd></div>}
        {memberId && <div><dt className="text-xs text-muted-foreground">Member ID</dt><dd className="font-medium tabular-nums text-foreground">{memberId}</dd></div>}
        {groupNumber && <div><dt className="text-xs text-muted-foreground">Group</dt><dd className="font-medium tabular-nums text-foreground">{groupNumber}</dd></div>}
      </dl>
      {copays.length > 0 && (
        <div className="mt-4 grid grid-cols-3 gap-2 border-t border-border pt-3">
          {copays.map((c) => (
            <div key={c.label}>
              <p className="text-[10px] uppercase tracking-wide text-muted-foreground">{c.label}</p>
              <p className="text-sm font-semibold tabular-nums text-foreground">{c.amount}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
});
