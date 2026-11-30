"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface LostPetBannerProps extends React.HTMLAttributes<HTMLDivElement> {
  petName?: string;
  description?: string;
  lastSeen?: string;
  contact?: string;
  onReportSighting?: () => void;
}

/** Lost pet alert banner: description, last-seen and a report-sighting action. */
export const LostPetBanner = React.forwardRef<HTMLDivElement, LostPetBannerProps>(function LostPetBanner(
  { className, petName = "Bruno", description = "Golden retriever, red collar, microchipped", lastSeen = "HSR Layout sector 2, 6:10 PM", contact = "+91 99516 72843", onReportSighting, ...props }, ref
) {
  return (
    <div ref={ref} role="alert" className={cn("flex w-full items-start gap-3 rounded-xl border border-destructive/40 bg-destructive/10 p-3.5", className)} {...props}>
      <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-destructive text-base font-bold text-destructive-foreground">{petName.slice(0, 1)}</span>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-semibold text-foreground">Lost: {petName}</p>
        <p className="mt-0.5 break-words text-xs text-muted-foreground">{description}</p>
        <p className="mt-1 break-words text-xs text-muted-foreground">Last seen: {lastSeen} · {contact}</p>
        {onReportSighting && (
          <button type="button" onClick={onReportSighting} className={cn("mt-2 rounded-lg bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90", FOCUS_RING)}>
            Report a sighting
          </button>
        )}
      </div>
    </div>
  );
});
