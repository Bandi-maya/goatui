"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Switch } from "./switch";
import { BellIcon, TrendingUpIcon, TrendingDownIcon, TrashIcon } from "../lib/icons";

export type AlertDirection = "above" | "below";

export interface PriceAlertRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onToggle"> {
  asset?: string;
  direction?: AlertDirection;
  targetLabel?: string;
  distanceLabel?: string;
  active?: boolean;
  onToggle?: (active: boolean) => void;
  onDelete?: () => void;
}

const PriceAlertRow = React.forwardRef<HTMLDivElement, PriceAlertRowProps>(
  ({ asset = "BTC", direction = "above", targetLabel = "₹72,00,000", distanceLabel = "4.2% away", active = true, onToggle, onDelete, className, ...props }, ref) => {
    const [isOn, setIsOn] = React.useState(active);

    return (
      <div
        ref={ref}
        className={cn("flex w-full max-w-[380px] items-center gap-3 rounded-2xl border border-border bg-card p-3 shadow-sm", className)}
        {...props}
      >
        <span className={cn("flex h-9 w-9 items-center justify-center rounded-xl", isOn ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground")}>
          <BellIcon className="h-4 w-4" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-1.5 text-sm font-semibold">
            {asset}
            <span className={cn("flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[10px] font-medium", direction === "above" ? "bg-success/15 text-success" : "bg-destructive/15 text-destructive")}>
              {direction === "above" ? <TrendingUpIcon className="h-2.5 w-2.5" /> : <TrendingDownIcon className="h-2.5 w-2.5" />}
              {direction}
            </span>
            <span className="tabular-nums">{targetLabel}</span>
          </span>
          <span className="text-[11px] text-muted-foreground">{isOn ? distanceLabel : "Alert paused"}</span>
        </span>
        <Switch
          checked={isOn}
          onCheckedChange={(next) => {
            setIsOn(next);
            onToggle?.(next);
          }}
          aria-label={`${asset} price alert`}
        />
        <button
          type="button"
          aria-label={`Delete ${asset} alert`}
          onClick={onDelete}
          className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
        >
          <TrashIcon className="h-3.5 w-3.5" />
        </button>
      </div>
    );
  }
);
PriceAlertRow.displayName = "PriceAlertRow";

export { PriceAlertRow };
