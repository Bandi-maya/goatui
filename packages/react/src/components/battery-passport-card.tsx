"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FileIcon } from "../lib/icons";

export interface PassportFact {
  label: string;
  value: string;
}

const DEFAULT_FACTS: PassportFact[] = [
  { label: "Chemistry", value: "LFP prismatic" },
  { label: "Capacity", value: "60.4 kWh" },
  { label: "Recycled content", value: "12%" },
  { label: "Carbon footprint", value: "4.1 t CO2e" },
];

/** The battery's passport: what it is made of and what it cost the planet. */
export interface BatteryPassportCardProps extends React.HTMLAttributes<HTMLDivElement> {
  packId?: string;
  facts?: PassportFact[];
  manufacturedLabel?: string;
}

export const BatteryPassportCard = React.forwardRef<HTMLDivElement, BatteryPassportCardProps>(
  function BatteryPassportCard(
    {
      className,
      packId = "PK-2024-8F42",
      facts = DEFAULT_FACTS,
      manufacturedLabel = "made Aug 2024, Sample City plant",
      ...props
    },
    ref
  ) {
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary/10 text-primary">
            <FileIcon className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-foreground">Battery passport</p>
            <p className="truncate text-xs text-muted-foreground">
              Pack {packId} · {manufacturedLabel}
            </p>
          </div>
        </div>
        <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2">
          {facts.map((fact) => (
            <div key={fact.label} className="rounded-md border border-border bg-background p-2">
              <dt className="text-[10px] uppercase tracking-wide text-muted-foreground">
                {fact.label}
              </dt>
              <dd className="mt-0.5 text-xs font-medium text-foreground">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    );
  }
);

export default BatteryPassportCard;
