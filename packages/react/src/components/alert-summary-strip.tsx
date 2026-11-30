"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";
import { ALERT_TONES, type AlertTone } from "./alert-tones";

export interface AlertSummaryStripProps extends Omit<LoaderBaseProps, "children" | "onChange" | "onSelect"> {
  /** Counts per tone. Zero counts are shown dimmed. */
  counts: Partial<Record<AlertTone, number>>;
  /** Tone currently used as a filter. */
  selected?: AlertTone | null;
  onSelect?: (tone: AlertTone | null) => void;
}

const ORDER: AlertTone[] = ["danger", "warning", "info", "success"];
const NAMES: Record<AlertTone, string> = { danger: "Critical", warning: "Warnings", info: "Info", success: "Resolved" };

/** Row of severity counters that double as filters. Click the selected one again to clear. */
export const AlertSummaryStrip = React.forwardRef<HTMLDivElement, AlertSummaryStripProps>(
  ({ counts, selected = null, onSelect, className, label = "Alert summary", ...props }, ref) => (
    <div ref={ref} role="group" aria-label={label} className={cn("box-border flex w-full max-w-md flex-wrap gap-2", className)} {...props}>
      {ORDER.map((tone) => {
        const n = counts[tone] ?? 0;
        const on = selected === tone;
        return (
          <button
            key={tone}
            type="button"
            aria-pressed={on}
            onClick={() => onSelect?.(on ? null : tone)}
            className={cn(
              "inline-flex appearance-none items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-[background-color,transform,opacity] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:active:scale-100",
              on ? cn(ALERT_TONES[tone].box, "text-foreground") : "border-border bg-card text-foreground hover:bg-muted",
              n === 0 && !on && "opacity-50",
            )}
          >
            <span aria-hidden="true" className={cn("h-2 w-2 rounded-full", ALERT_TONES[tone].dot)} />
            <span className="tabular-nums">{n}</span>
            <span className="text-muted-foreground">{NAMES[tone]}</span>
          </button>
        );
      })}
    </div>
  ),
);
AlertSummaryStrip.displayName = "AlertSummaryStrip";
