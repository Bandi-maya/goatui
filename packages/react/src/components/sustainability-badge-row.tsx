"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon, GlobeIcon } from "../lib/icons";

export interface EcoBadge {
  label: string;
  detail: string;
}

/** Certification and sustainability badges with tap-to-read detail. */
export interface SustainabilityBadgeRowProps extends React.HTMLAttributes<HTMLDivElement> {
  badges?: EcoBadge[];
  footprintLabel?: string;
}

export const SustainabilityBadgeRow = React.forwardRef<HTMLDivElement, SustainabilityBadgeRowProps>(
  function SustainabilityBadgeRow(
    {
      className,
      badges = [
        { label: "GOTS organic", detail: "Certified organic cotton, chain of custody audited." },
        { label: "Fair trade", detail: "Stitchers paid a verified living wage." },
        { label: "Recycled pack", detail: "Ships in 100% recycled paper, no plastic." },
      ],
      footprintLabel = "4.2 kg CO2e, 38% below category average",
      ...props
    },
    ref
  ) {
    const [open, setOpen] = React.useState<string | null>(null);
    const active = badges.find((b) => b.label === open);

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
          <GlobeIcon className="h-4 w-4 text-success" />
          <p className="font-serif text-lg text-foreground">How this is made</p>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {badges.map((badge) => (
            <button
              key={badge.label}
              type="button"
              aria-pressed={open === badge.label}
              onClick={() => setOpen(open === badge.label ? null : badge.label)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs transition-colors",
                open === badge.label
                  ? "border-success bg-success/10 text-success"
                  : "border-border bg-transparent text-muted-foreground hover:border-success/50"
              )}
            >
              <CheckIcon className="h-3 w-3" /> {badge.label}
            </button>
          ))}
        </div>
        <p className="mt-3 border-t border-dashed border-border pt-2 text-xs text-muted-foreground">
          {active ? active.detail : `Footprint: ${footprintLabel}. Tap a badge to read what it covers.`}
        </p>
      </div>
    );
  }
);

export default SustainabilityBadgeRow;
