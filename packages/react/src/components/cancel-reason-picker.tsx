"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CancelReason {
  id: string;
  label: string;
  detail?: string;
  asksComment?: boolean;
}

export interface CancelReasonPickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSubmit"> {
  reasons?: CancelReason[];
  planLabel?: string;
  onSubmit?: (reasonId: string, comment: string) => void;
  onKeep?: () => void;
}

const DEFAULT_REASONS: CancelReason[] = [
  { id: "cr-1", label: "Too expensive", detail: "The plan no longer fits the budget" },
  { id: "cr-2", label: "Missing a feature", detail: "Something we need is not there", asksComment: true },
  { id: "cr-3", label: "Switching to another tool", detail: "We found a different fit" },
  { id: "cr-4", label: "Project ended", detail: "We do not need it right now" },
];

const CancelReasonPicker = React.forwardRef<HTMLDivElement, CancelReasonPickerProps>(
  (
    {
      className,
      reasons = DEFAULT_REASONS,
      planLabel = "Pro",
      onSubmit,
      onKeep,
      ...props
    },
    ref
  ) => {
    const [picked, setPicked] = React.useState<string | null>(null);
    const [comment, setComment] = React.useState("");
    const active = reasons.find((r) => r.id === picked);
    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <h3 className="font-serif text-lg text-foreground">Before you go</h3>
        <p className="mt-0.5 text-xs text-muted-foreground">
          What made you cancel {planLabel}? One tap is enough.
        </p>
        <div role="radiogroup" aria-label="Cancellation reason" className="mt-3 space-y-1.5">
          {reasons.map((r) => {
            const on = picked === r.id;
            return (
              <label
                key={r.id}
                className={cn(
                  "flex cursor-pointer items-center gap-2.5 rounded-md border p-2.5 transition-colors",
                  on ? "border-primary bg-primary/5" : "border-border hover:bg-muted"
                )}
              >
                <input
                  type="radio"
                  name="cancel-reason"
                  checked={on}
                  onChange={() => setPicked(r.id)}
                  className="h-3.5 w-3.5 accent-current"
                />
                <span>
                  <span className="block text-sm text-foreground">{r.label}</span>
                  {r.detail ? <span className="block text-[11px] text-muted-foreground">{r.detail}</span> : null}
                </span>
              </label>
            );
          })}
        </div>
        {active?.asksComment ? (
          <textarea
            aria-label="Which feature is missing"
            rows={2}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Which feature? We read every answer."
            className="mt-2 w-full resize-none rounded-md border border-border bg-background px-2 py-1.5 text-xs text-foreground placeholder:text-muted-foreground"
          />
        ) : null}
        <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onKeep}
            className="rounded-md border border-border px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted"
          >
            Keep {planLabel}
          </button>
          <button
            type="button"
            disabled={!picked}
            onClick={() => picked && onSubmit?.(picked, comment)}
            className="rounded-md bg-destructive px-3 py-1.5 text-xs font-medium text-destructive-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            Continue cancellation
          </button>
        </div>
      </div>
    );
  }
);
CancelReasonPicker.displayName = "CancelReasonPicker";

export { CancelReasonPicker };
