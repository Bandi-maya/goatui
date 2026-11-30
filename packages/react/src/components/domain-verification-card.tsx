"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { OgCheck, OgGlobe, OgRefresh } from "./org-extras-shared";

export interface DomainStep {
  id: string;
  label: string;
  /** DNS record detail shown in mono. */
  record?: string;
  done?: boolean;
}

export interface DomainVerificationCardProps {
  domain?: string;
  steps?: DomainStep[];
  onVerify?: () => void;
  verifying?: boolean;
  className?: string;
}

const DEFAULT_STEPS: DomainStep[] = [
  { id: "txt", label: "Add the TXT record", record: "goat-verify=9f3k2m", done: true },
  { id: "propagate", label: "Wait for DNS propagation", record: "up to 24h", done: true },
  { id: "verify", label: "Run verification", done: false },
];

const DomainVerificationCard = React.forwardRef<HTMLDivElement, DomainVerificationCardProps>(
  ({ domain = "acme.dev", steps = DEFAULT_STEPS, onVerify, verifying = false, className }, ref) => (
    <div ref={ref} className={cn("rounded-xl border border-border bg-card p-5", className)}>
      <div className="flex items-center gap-2.5">
        <span className="text-muted-foreground"><OgGlobe /></span>
        <h3 className="text-sm font-semibold text-foreground">Verify {domain}</h3>
      </div>
      <ol className="mt-3 flex flex-col gap-2">
        {steps.map((step, i) => (
          <li key={step.id} className="flex items-start gap-3">
            <span
              aria-hidden
              className={cn(
                "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold",
                step.done ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground",
              )}
            >
              {step.done ? <OgCheck width={10} height={10} /> : i + 1}
            </span>
            <div className="min-w-0">
              <p className={cn("text-xs", step.done ? "text-muted-foreground line-through" : "text-foreground")}>{step.label}</p>
              {step.record ? <p className="font-mono text-[10px] text-muted-foreground">{step.record}</p> : null}
            </div>
          </li>
        ))}
      </ol>
      {onVerify ? (
        <button
          type="button"
          onClick={onVerify}
          disabled={verifying}
          className="mt-4 flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:opacity-90 disabled:opacity-50"
        >
          <OgRefresh width={11} height={11} className={verifying ? "animate-spin" : undefined} />
          {verifying ? "Checking DNS..." : "Verify now"}
        </button>
      ) : null}
    </div>
  ),
);
DomainVerificationCard.displayName = "DomainVerificationCard";
export { DomainVerificationCard };
