"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon, ShieldIcon } from "../lib/icons";

export interface VerificationRequirement {
  id: string;
  label: string;
  met: boolean;
}

export interface VerificationRequestCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onApply"> {
  requirements?: VerificationRequirement[];
  reviewNote?: string;
  onApply?: () => void;
}

const DEFAULT_REQUIREMENTS: VerificationRequirement[] = [
  { id: "vr-1", label: "Government ID linked", met: true },
  { id: "vr-2", label: "1,000+ followers", met: true },
  { id: "vr-3", label: "Active in the last 90 days", met: true },
  { id: "vr-4", label: "Two mentions in the press", met: false },
];

const VerificationRequestCard = React.forwardRef<HTMLDivElement, VerificationRequestCardProps>(
  (
    {
      className,
      requirements = DEFAULT_REQUIREMENTS,
      reviewNote = "Reviews take about two weeks. We email you either way.",
      onApply,
      ...props
    },
    ref
  ) => {
    const met = requirements.filter((r) => r.met).length;
    const allMet = met === requirements.length;
    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center gap-2">
          <ShieldIcon className="h-4 w-4 shrink-0 text-primary" aria-hidden />
          <h3 className="font-serif text-lg text-foreground">Get verified</h3>
          <span className="ml-auto text-[11px] tabular-nums text-muted-foreground">
            {met}/{requirements.length} met
          </span>
        </div>
        <ul className="mt-3 space-y-1.5">
          {requirements.map((r) => (
            <li key={r.id} className="flex items-center gap-2 text-sm">
              <span
                className={cn(
                  "flex h-4 w-4 shrink-0 items-center justify-center rounded-full border",
                  r.met ? "border-success bg-success/10 text-success" : "border-border text-muted-foreground"
                )}
              >
                {r.met ? <CheckIcon className="h-2.5 w-2.5" aria-hidden /> : <span className="h-1 w-1 rounded-full bg-current" />}
              </span>
              <span className={r.met ? "text-foreground" : "text-muted-foreground"}>{r.label}</span>
            </li>
          ))}
        </ul>
        <div className="mt-3 border-t border-dashed border-border pt-3">
          <button
            type="button"
            disabled={!allMet}
            onClick={onApply}
            className="w-full rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {allMet ? "Apply for verification" : "Keep going - not eligible yet"}
          </button>
          <p className="mt-1.5 text-center text-[11px] text-muted-foreground">{reviewNote}</p>
        </div>
      </div>
    );
  }
);
VerificationRequestCard.displayName = "VerificationRequestCard";

export { VerificationRequestCard };
