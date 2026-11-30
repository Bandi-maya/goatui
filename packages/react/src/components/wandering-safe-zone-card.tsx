"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BellIcon } from "../lib/icons";

/** Safe-zone watch: is the person still inside the radius, and where were they last seen. */
export interface WanderingSafeZoneCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onToggleNotify"> {
  personName?: string;
  status?: "inside" | "outside";
  radiusLabel?: string;
  lastSeenLabel?: string;
  onToggleNotify?: (notify: boolean) => void;
}

export const WanderingSafeZoneCard = React.forwardRef<
  HTMLDivElement,
  WanderingSafeZoneCardProps
>(function WanderingSafeZoneCard(
  {
    className,
    personName = "Nana",
    status = "inside",
    radiusLabel = "500 m around home",
    lastSeenLabel = "seen 6 min ago, near the park gate",
    onToggleNotify,
    ...props
  },
  ref
) {
  const [notify, setNotify] = React.useState(true);
  const inside = status === "inside";

  return (
    <div
      ref={ref}
      className={cn(
        "rounded-md border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
        inside ? "border-success/40" : "border-destructive/50",
        className
      )}
      {...props}
    >
      <div className="flex items-center gap-3">
        <div
          aria-hidden="true"
          className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 border-dashed border-border"
        >
          <span className="h-2 w-2 rounded-full bg-muted-foreground" />
          <span
            className={cn(
              "absolute h-2.5 w-2.5 rounded-full ring-2 ring-card",
              inside ? "bg-success" : "bg-destructive",
              inside ? "right-2.5 top-3.5" : "-right-1 -top-1"
            )}
          />
        </div>
        <div className="min-w-0 flex-1">
          <p
            className={cn(
              "text-sm font-medium",
              inside ? "text-success" : "text-destructive"
            )}
            role="status"
          >
            {personName} is {inside ? "within the safe zone" : "outside the safe zone"}
          </p>
          <p className="mt-0.5 truncate text-xs text-muted-foreground">
            {radiusLabel} · {lastSeenLabel}
          </p>
        </div>
      </div>
      <button
        type="button"
        aria-pressed={notify}
        onClick={() => {
          const next = !notify;
          setNotify(next);
          onToggleNotify?.(next);
        }}
        className={cn(
          "mt-3 inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors",
          notify
            ? "border-primary/60 bg-primary/10 text-primary"
            : "border-border text-foreground"
        )}
      >
        <BellIcon className="h-3 w-3" />
        {notify ? "You'll be alerted if they leave" : "Notify me if they leave"}
      </button>
    </div>
  );
});

export default WanderingSafeZoneCard;
