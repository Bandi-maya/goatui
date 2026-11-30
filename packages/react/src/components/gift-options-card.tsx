"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GiftOptions {
  wrap: boolean;
  hidePrices: boolean;
  message: string;
}

export interface GiftOptionsCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  value?: GiftOptions;
  wrapPriceLabel?: string;
  onChange?: (value: GiftOptions) => void;
}

const DEFAULT_VALUE: GiftOptions = { wrap: true, hidePrices: true, message: "" };

const GiftOptionsCard = React.forwardRef<HTMLDivElement, GiftOptionsCardProps>(
  (
    {
      className,
      value = DEFAULT_VALUE,
      wrapPriceLabel = "Free during the launch week",
      onChange,
      ...props
    },
    ref
  ) => {
    const [current, setCurrent] = React.useState(value);
    const update = (patch: Partial<GiftOptions>) => {
      const next = { ...current, ...patch };
      setCurrent(next);
      onChange?.(next);
    };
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
        <h3 className="font-serif text-lg text-foreground">Gift options</h3>
        <div className="mt-2 space-y-1.5">
          <label className="flex cursor-pointer items-center gap-2.5 rounded-md px-1 py-1.5 transition-colors hover:bg-muted">
            <input
              type="checkbox"
              checked={current.wrap}
              onChange={(e) => update({ wrap: e.target.checked })}
              className="h-3.5 w-3.5 accent-current"
            />
            <span className="min-w-0 flex-1 text-sm text-foreground">Gift wrap</span>
            <span className="shrink-0 text-[11px] text-muted-foreground">{wrapPriceLabel}</span>
          </label>
          <label className="flex cursor-pointer items-center gap-2.5 rounded-md px-1 py-1.5 transition-colors hover:bg-muted">
            <input
              type="checkbox"
              checked={current.hidePrices}
              onChange={(e) => update({ hidePrices: e.target.checked })}
              className="h-3.5 w-3.5 accent-current"
            />
            <span className="min-w-0 flex-1 text-sm text-foreground">Hide prices on the packing slip</span>
          </label>
        </div>
        <label className="mt-2 block border-t border-dashed border-border pt-3">
          <span className="block text-[11px] font-medium text-muted-foreground">Gift message</span>
          <textarea
            aria-label="Gift message"
            rows={2}
            maxLength={200}
            value={current.message}
            onChange={(e) => update({ message: e.target.value })}
            placeholder="A note for the box"
            className="mt-1 w-full resize-none rounded-md border border-border bg-background px-2 py-1.5 text-xs text-foreground placeholder:text-muted-foreground"
          />
          <span className="mt-0.5 block text-right text-[10px] tabular-nums text-muted-foreground">
            {current.message.length}/200
          </span>
        </label>
      </div>
    );
  }
);
GiftOptionsCard.displayName = "GiftOptionsCard";

export { GiftOptionsCard };
