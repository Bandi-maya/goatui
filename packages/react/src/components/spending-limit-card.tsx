"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SpendingLimitCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "onSave"> {
  currency?: string;
  spent?: number;
  limit?: number;
  onSave?: (limit: number) => void;
}

const SpendingLimitCard = React.forwardRef<HTMLDivElement, SpendingLimitCardProps>(
  ({ className, currency = "Rs ", spent = 3200, limit = 5000, onSave, ...props }, ref) => {
    const [draft, setDraft] = React.useState(String(limit));
    const pct = Math.min(100, Math.round((spent / Math.max(1, limit)) * 100));
    const over = spent > limit;
    const near = !over && pct >= 80;
    const parsed = Number(draft);
    const valid = Number.isFinite(parsed) && parsed > 0;
    const dirty = valid && parsed !== limit;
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
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-serif text-lg text-foreground">Spending limit</h3>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-[11px] font-medium tabular-nums",
              over
                ? "bg-destructive/10 text-destructive"
                : near
                  ? "bg-warning/10 text-warning"
                  : "bg-muted text-muted-foreground"
            )}
          >
            {pct}% used
          </span>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">
          <span className="font-semibold tabular-nums text-foreground">
            {currency}
            {spent.toLocaleString("en-IN")}
          </span>{" "}
          spent of{" "}
          <span className="tabular-nums">
            {currency}
            {limit.toLocaleString("en-IN")}
          </span>{" "}
          this cycle
        </p>
        <div
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={limit}
          aria-valuenow={Math.min(spent, limit)}
          aria-label="Spending this cycle"
          className="mt-2 h-1.5 w-full overflow-hidden rounded bg-border"
        >
          <span
            className={cn("block h-full rounded", over ? "bg-destructive" : near ? "bg-warning" : "bg-primary")}
            style={{ width: `${pct}%` }}
          />
        </div>
        {over ? (
          <p role="alert" className="mt-2 text-[11px] text-destructive">
            Over the limit - new usage is paused until the next cycle or a higher limit.
          </p>
        ) : null}
        <div className="mt-3 flex items-end gap-2 border-t border-dashed border-border pt-3">
          <label className="min-w-0 flex-1">
            <span className="block text-[11px] font-medium text-muted-foreground">Monthly limit ({currency.trim()})</span>
            <input
              inputMode="numeric"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              aria-label="Monthly spending limit"
              className="mt-1 w-full rounded-md border border-border bg-background px-2 py-1.5 text-sm tabular-nums text-foreground"
            />
          </label>
          <button
            type="button"
            disabled={!dirty}
            onClick={() => onSave?.(parsed)}
            className="shrink-0 rounded-md bg-primary px-2.5 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-40"
          >
            Save
          </button>
        </div>
        {!valid ? (
          <p role="alert" className="mt-1.5 text-[11px] text-destructive">
            Enter a positive number.
          </p>
        ) : null}
      </div>
    );
  }
);
SpendingLimitCard.displayName = "SpendingLimitCard";

export { SpendingLimitCard };
