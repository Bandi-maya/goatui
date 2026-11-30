"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface PhotoConsentPreferenceRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  use?: string;
  detail?: string;
  consent?: boolean;
  onConsentChange?: (consent: boolean) => void;
}

/** Photo consent preference row: one use of photos with a switch for whether the parent agrees. */
export const PhotoConsentPreferenceRow = React.forwardRef<HTMLDivElement, PhotoConsentPreferenceRowProps>(function PhotoConsentPreferenceRow(
  { className, use = "Photos in the nursery newsletter", detail = "Faces shown, no names", consent = false, onConsentChange, ...props }, ref
) {
  const [on, setOn] = React.useState(consent);
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{use}</p>
        <p className="break-words text-xs text-muted-foreground">{detail}</p>
      </div>
      <button type="button" role="switch" aria-checked={on} aria-label={use} onClick={() => { setOn(!on); onConsentChange?.(!on); }} className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors duration-150 ease-out motion-reduce:transition-none", on ? "border-success/40 bg-success/10 text-success" : "border-border bg-background text-foreground", FOCUS_RING)}>{on ? "Agreed" : "Not agreed"}</button>
    </div>
  );
});
