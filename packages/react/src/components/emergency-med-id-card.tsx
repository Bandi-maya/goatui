"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { EyeIcon, EyeOffIcon, HeartIcon } from "../lib/icons";

/** Wallet-style medical ID: blood type up front, conditions, allergies and emergency contact one tap away. */
export interface EmergencyMedIdCardProps
  extends React.HTMLAttributes<HTMLDivElement> {
  name?: string;
  bloodType?: string;
  conditions?: string[];
  allergies?: string[];
  contactName?: string;
  contactPhone?: string;
  defaultExpanded?: boolean;
}

export const EmergencyMedIdCard = React.forwardRef<HTMLDivElement, EmergencyMedIdCardProps>(
  function EmergencyMedIdCard(
    {
      className,
      name = "Sample Rao",
      bloodType = "B+",
      conditions = ["Type 2 diabetes", "Hypertension", "Left knee replaced 2023"],
      allergies = ["Penicillin", "Sulfa drugs"],
      contactName = "Ravi (son)",
      contactPhone = "+91 98000 12345",
      defaultExpanded = false,
      ...props
    },
    ref
  ) {
    const [expanded, setExpanded] = React.useState(defaultExpanded);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-destructive/10 text-destructive">
              <HeartIcon className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-foreground">{name}</p>
              <p className="text-xs text-muted-foreground">
                Blood type <span className="font-semibold text-foreground">{bloodType}</span>
              </p>
            </div>
          </div>
          <button
            type="button"
            aria-expanded={expanded}
            onClick={() => setExpanded((v) => !v)}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-border px-2.5 py-1.5 text-xs font-medium text-foreground"
          >
            {expanded ? (
              <>
                <EyeOffIcon className="h-3.5 w-3.5" /> Hide ID
              </>
            ) : (
              <>
                <EyeIcon className="h-3.5 w-3.5" /> Show full ID
              </>
            )}
          </button>
        </div>
        {expanded ? (
          <div className="mt-3 space-y-2 border-t border-border pt-3">
            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Conditions</p>
              <div className="mt-1 flex flex-wrap gap-1.5">
                {conditions.map((c) => (
                  <span
                    key={c}
                    className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Allergies</p>
              <div className="mt-1 flex flex-wrap gap-1.5">
                {allergies.map((a) => (
                  <span
                    key={a}
                    className="rounded-full bg-destructive/10 px-2 py-0.5 text-xs font-medium text-destructive"
                  >
                    {a}
                  </span>
                ))}
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              In an emergency call{" "}
              <span className="font-medium text-foreground">
                {contactName} · {contactPhone}
              </span>
            </p>
          </div>
        ) : null}
      </div>
    );
  }
);

export default EmergencyMedIdCard;
