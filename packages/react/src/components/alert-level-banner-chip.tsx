"use client";

import * as React from "react";
import { cn } from "../lib/utils";
export type AlertLevel = "advisory" | "watch" | "warning" | "emergency";

export interface AlertLevelBannerChipProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  level?: AlertLevel;
  message?: string;
}

const LABEL: Record<AlertLevel, string> = { advisory: "Advisory", watch: "Watch", warning: "Warning", emergency: "Emergency" };
const TONE: Record<AlertLevel, string> = {
  advisory: "border-primary/40 bg-primary/10 text-primary",
  watch: "border-warning/40 bg-warning/10 text-warning",
  warning: "border-destructive/40 bg-destructive/10 text-destructive",
  emergency: "border-destructive bg-destructive text-destructive-foreground",
};

/** Alert level banner chip: the current alert level for the area with a short message. */
export const AlertLevelBannerChip = React.forwardRef<HTMLDivElement, AlertLevelBannerChipProps>(function AlertLevelBannerChip(
  { className, level = "warning", message = "Red flag fire weather until 9 PM", ...props }, ref
) {
  return (
    <div ref={ref} role={level === "emergency" || level === "warning" ? "alert" : "status"} className={cn("inline-flex max-w-full items-baseline gap-2 rounded-lg border px-3 py-1.5 text-sm", TONE[level], className)} {...props}>
      <span className="shrink-0 text-xs font-bold uppercase tracking-wide">{LABEL[level]}</span>
      <span className="min-w-0 break-words font-medium">{message}</span>
    </div>
  );
});
