"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface StockAlertItem {
  id: string;
  name: string;
  detail: string;
  watching: boolean;
}

export interface StockAlertToggleProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  item?: StockAlertItem;
  channelNote?: string;
  onChange?: (id: StockAlertItem["id"], watching: boolean) => void;
}

const DEFAULT_ITEM: StockAlertItem = {
  id: "sa-1",
  name: "Linen shirt - ivory, M",
  detail: "Out of stock since 18 Nov",
  watching: true,
};

const StockAlertToggle = React.forwardRef<HTMLDivElement, StockAlertToggleProps>(
  (
    {
      className,
      item = DEFAULT_ITEM,
      channelNote = "Email and push when it is back.",
      onChange,
      ...props
    },
    ref
  ) => {
    const [on, setOn] = React.useState(item.watching);
    return (
      <div
        ref={ref}
        className={cn(
          "flex w-full max-w-full items-center gap-3 rounded-md border border-border bg-card p-3",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-medium text-foreground">{item.name}</span>
          <span className="block text-[11px] text-muted-foreground">
            {item.detail}
            {on ? ` · ${channelNote}` : ""}
          </span>
        </span>
        <button
          type="button"
          role="switch"
          aria-checked={on}
          aria-label={`Stock alert for ${item.name}`}
          onClick={() => {
            const next = !on;
            setOn(next);
            onChange?.(item.id, next);
          }}
          className={cn(
            "relative h-5 w-9 shrink-0 rounded-full transition-colors",
            on ? "bg-primary" : "bg-border"
          )}
        >
          <span
            className={cn(
              "absolute top-0.5 h-4 w-4 rounded-full bg-card shadow transition-all",
              on ? "left-[1.125rem]" : "left-0.5"
            )}
          />
        </button>
      </div>
    );
  }
);
StockAlertToggle.displayName = "StockAlertToggle";

export { StockAlertToggle };
