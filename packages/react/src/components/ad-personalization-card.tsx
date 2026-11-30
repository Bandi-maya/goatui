"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { PvSwitch, PvTag } from "./privacy-shared";

export interface AdPersonalizationCardProps {
  enabled?: boolean;
  defaultEnabled?: boolean;
  onChange?: (on: boolean) => void;
  /** What changes when it is off, shown as reassurance copy. */
  offNote?: string;
  className?: string;
}

const AdPersonalizationCard = React.forwardRef<HTMLDivElement, AdPersonalizationCardProps>(
  (
    {
      enabled,
      defaultEnabled = false,
      onChange,
      offNote = "You will still see ads, just not based on your activity.",
      className,
    },
    ref,
  ) => {
    const [inner, setInner] = React.useState(defaultEnabled);
    const on = enabled ?? inner;
    const toggle = () => {
      const next = !on;
      if (enabled === undefined) setInner(next);
      onChange?.(next);
    };

    return (
      <div ref={ref} className={cn("flex items-start gap-3 rounded-xl border border-border bg-card p-4", className)}>
        <span className="mt-0.5 shrink-0 text-muted-foreground"><PvTag /></span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-foreground">Ad personalization</h3>
            <PvSwitch checked={enabled} defaultChecked={defaultEnabled} onChange={onChange} label="Ad personalization" />
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            {on ? "Ads are tailored using your activity and connected accounts." : offNote}
          </p>
          <button type="button" onClick={toggle} className="mt-1.5 text-[11px] font-medium text-foreground underline underline-offset-2 hover:opacity-80">
            {on ? "Turn off" : "Turn on"}
          </button>
        </div>
      </div>
    );
  },
);
AdPersonalizationCard.displayName = "AdPersonalizationCard";
export { AdPersonalizationCard };
