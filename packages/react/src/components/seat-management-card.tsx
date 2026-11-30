"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { MinusIcon, PlusIcon } from "../lib/icons";

export interface SeatManagementCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  used?: number;
  total?: number;
  pricePerSeat?: string;
  onSeatsChange?: (seats: number) => void;
}

const SeatManagementCard = React.forwardRef<HTMLDivElement, SeatManagementCardProps>(
  (
    {
      className,
      used = 18,
      total = 25,
      pricePerSeat = "Rs 299 / seat / month",
      onSeatsChange,
      ...props
    },
    ref
  ) => {
    const [pending, setPending] = React.useState(total);
    const pct = Math.min(100, Math.round((used / Math.max(1, total)) * 100));
    const nearLimit = pct >= 80;
    const delta = pending - total;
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
          <h3 className="font-serif text-lg text-foreground">Seats</h3>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-[11px] font-medium tabular-nums",
              nearLimit ? "bg-warning/10 text-warning" : "bg-muted text-muted-foreground"
            )}
          >
            {used} of {total} used
          </span>
        </div>
        <div
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={used}
          aria-label="Seats used"
          className="mt-3 h-1.5 w-full overflow-hidden rounded bg-border"
        >
          <span
            className={cn("block h-full rounded", nearLimit ? "bg-warning" : "bg-primary")}
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-border pt-3">
          <div>
            <p className="text-xs font-medium text-foreground">Plan seats</p>
            <p className="text-[11px] text-muted-foreground">{pricePerSeat}</p>
          </div>
          <span className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Remove a seat"
              disabled={pending <= used}
              onClick={() => setPending((p) => Math.max(used, p - 1))}
              className="rounded-md border border-border p-1.5 text-foreground transition-colors hover:bg-muted disabled:opacity-40"
            >
              <MinusIcon className="h-3.5 w-3.5" aria-hidden />
            </button>
            <span className="w-10 text-center text-sm font-semibold tabular-nums text-foreground">{pending}</span>
            <button
              type="button"
              aria-label="Add a seat"
              onClick={() => setPending((p) => p + 1)}
              className="rounded-md border border-border p-1.5 text-foreground transition-colors hover:bg-muted"
            >
              <PlusIcon className="h-3.5 w-3.5" aria-hidden />
            </button>
          </span>
        </div>
        {delta !== 0 ? (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-md bg-muted p-2.5">
            <p className="text-xs text-muted-foreground">
              {delta > 0
                ? `Adding ${delta} seat${delta === 1 ? "" : "s"} - prorated on this cycle's invoice.`
                : `Removing ${-delta} seat${delta === -1 ? "" : "s"} - credited on the next invoice.`}
            </p>
            <button
              type="button"
              onClick={() => onSeatsChange?.(pending)}
              className="rounded-md bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Confirm
            </button>
          </div>
        ) : null}
      </div>
    );
  }
);
SeatManagementCard.displayName = "SeatManagementCard";

export { SeatManagementCard };
