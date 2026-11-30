"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { focusRing } from "../lib/wx-utils";

export interface SevereAlertBannerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children"> {
  severity: "advisory" | "watch" | "warning";
  title: string;
  area?: string;
  until?: string;
  onDismiss?: () => void;
}

const TONE = {
  advisory: { word: "Advisory", cls: "border-info" },
  watch: { word: "Watch", cls: "border-warning" },
  warning: { word: "Warning", cls: "border-destructive" },
} as const;

/** Weather alert banner. A warning is announced as an alert, lower levels as status. The level is always written. */
const SevereAlertBanner = React.forwardRef<HTMLDivElement, SevereAlertBannerProps>(({ severity, title, area, until, onDismiss, className, ...props }, ref) => {
  const t = TONE[severity];
  return (
    <div ref={ref} role={severity === "warning" ? "alert" : "status"} className={cn("flex w-full items-start gap-3 rounded-2xl border-2 bg-card p-4 text-card-foreground", t.cls, className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-bold uppercase tracking-wide">{t.word}</p>
        <p className="font-semibold">{title}</p>
        {area || until ? <p className="text-sm text-muted-foreground">{[area, until ? `Until ${until}` : ""].filter(Boolean).join(" · ")}</p> : null}
      </div>
      {onDismiss ? <button type="button" onClick={onDismiss} className={cn("min-h-11 rounded-full px-3 text-sm font-semibold", focusRing)}>Dismiss</button> : null}
    </div>
  );
});
SevereAlertBanner.displayName = "SevereAlertBanner";

export { SevereAlertBanner };
