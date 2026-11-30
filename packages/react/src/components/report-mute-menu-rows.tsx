"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FlagIcon } from "../lib/icons";

const REPORT_REASONS = ["Spam", "Harassment", "Misinformation"];
const MUTE_DURATIONS = ["24 hours", "7 days", "Forever"];

/** Report and mute menu rows: pick a report reason and a mute duration. */
export interface ReportMuteMenuRowsProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSubmit"> {
  subject?: string;
  onSubmit?: (reason: string, duration: string) => void;
  onCancel?: () => void;
}

export const ReportMuteMenuRows = React.forwardRef<HTMLDivElement, ReportMuteMenuRowsProps>(
  function ReportMuteMenuRows(
    { className, subject = "@spam_bot99", onSubmit, onCancel, ...props },
    ref
  ) {
    const [reason, setReason] = React.useState(REPORT_REASONS[0]);
    const [duration, setDuration] = React.useState(MUTE_DURATIONS[1]);
    const [done, setDone] = React.useState(false);

    const renderOptions = (options: string[], value: string, set: (v: string) => void, name: string) => (
      <div className="space-y-1">
        {options.map((o) => (
          <label
            key={o}
            className={cn(
              "flex cursor-pointer items-center gap-2 rounded-md border px-3 py-1.5 text-sm transition-colors",
              value === o ? "border-primary bg-primary/10 text-foreground" : "border-transparent text-foreground"
            )}
          >
            <input
              type="radio"
              name={name}
              checked={value === o}
              onChange={() => set(o)}
              className="h-3.5 w-3.5 accent-primary"
            />
            {o}
          </label>
        ))}
      </div>
    );

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        {done ? (
          <p role="status" className="text-sm text-foreground">
            Report sent ({reason.toLowerCase()}). {subject} is muted for {duration.toLowerCase()}.
          </p>
        ) : (
          <>
            <div className="flex items-center gap-2">
              <FlagIcon className="h-4 w-4 text-destructive" aria-hidden="true" />
              <h4 className="font-serif text-lg text-foreground">Report {subject}</h4>
            </div>
            <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.06em] text-muted-foreground">Reason</p>
            <div className="mt-1">{renderOptions(REPORT_REASONS, reason, setReason, "report-reason")}</div>
            <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.06em] text-muted-foreground">Also mute for</p>
            <div className="mt-1">{renderOptions(MUTE_DURATIONS, duration, setDuration, "mute-duration")}</div>
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setDone(true);
                  onSubmit?.(reason, duration);
                }}
                className="flex-1 rounded-md border border-destructive bg-destructive px-3 py-2 text-xs font-medium text-destructive-foreground"
              >
                Send report
              </button>
              <button
                type="button"
                onClick={onCancel}
                className="rounded-md border border-border bg-transparent px-3 py-2 text-xs font-medium text-foreground"
              >
                Cancel
              </button>
            </div>
          </>
        )}
      </div>
    );
  }
);

export default ReportMuteMenuRows;
