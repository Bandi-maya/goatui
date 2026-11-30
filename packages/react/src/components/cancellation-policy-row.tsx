"use client";

import * as React from "react";
import { cn } from "../lib/utils";

const POLICY_DETAILS: Record<string, string> = {
  Flexible: "Full refund up to 24 hours before check-in",
  Moderate: "Full refund up to 5 days before check-in",
  Firm: "50% refund up to 7 days before check-in",
  Strict: "50% refund up to 14 days before check-in",
};

/** Which refund promise the listing makes. */
export interface CancellationPolicyRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onPolicyChange"> {
  policies?: string[];
  initialPolicy?: string;
  onPolicyChange?: (policy: string) => void;
}

export const CancellationPolicyRow = React.forwardRef<HTMLDivElement, CancellationPolicyRowProps>(
  function CancellationPolicyRow(
    {
      className,
      policies = ["Flexible", "Moderate", "Firm", "Strict"],
      initialPolicy = "Moderate",
      onPolicyChange,
      ...props
    },
    ref
  ) {
    const [policy, setPolicy] = React.useState(initialPolicy);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium text-foreground">Cancellation policy</p>
          <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">{policy}</span>
        </div>
        <p className="mt-0.5 text-xs text-muted-foreground">
          {POLICY_DETAILS[policy] ?? "Custom terms apply"}.
        </p>
        <button
          type="button"
          onClick={() => {
            const next = policies[(policies.indexOf(policy) + 1) % policies.length];
            setPolicy(next);
            onPolicyChange?.(next);
          }}
          className="mt-3 rounded-md border border-border bg-transparent px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted active:scale-[0.97] motion-reduce:transition-none"
        >
          Change policy
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          The new policy applies to bookings made after the change.
        </p>
      </div>
    );
  }
);

export default CancellationPolicyRow;
