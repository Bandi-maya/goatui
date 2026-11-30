"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { useControllable } from "../lib/select-shared";

export interface TipSelectorProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Percentage presets. */
  presets?: number[];
  /** Selected preset percent, "custom" or "none". */
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Currency symbol for the custom input, e.g. "$". */
  currencySymbol?: string;
  customAmount?: string;
  onCustomAmountChange?: (amount: string) => void;
}

/** Tip selector: percentage presets with a custom amount and a no-tip option. */
export const TipSelector = React.forwardRef<HTMLDivElement, TipSelectorProps>(function TipSelector(
  { className, presets = [10, 15, 20], value, defaultValue, onValueChange, currencySymbol = "$", customAmount, onCustomAmountChange, ...props }, ref
) {
  const [active, setActive] = useControllable<string | undefined>(value, defaultValue, (v) => { if (v != null) onValueChange?.(v); });
  const chip = (selected: boolean) =>
    cn(
      "rounded-full border px-3.5 py-1.5 text-sm tabular-nums transition-[transform,background-color,border-color] duration-150 ease-out active:scale-95 motion-reduce:transition-none",
      selected ? "border-primary bg-primary text-primary-foreground" : "border-border text-foreground",
      FOCUS_RING
    );
  return (
    <div ref={ref} className={cn("w-full max-w-sm", className)} {...props}>
      <div role="radiogroup" aria-label="Tip" className="flex flex-wrap gap-2">
        {presets.map((p) => (
          <button key={p} type="button" role="radio" aria-checked={active === String(p)} onClick={() => setActive(String(p))} className={chip(active === String(p))}>
            {p}%
          </button>
        ))}
        <button type="button" role="radio" aria-checked={active === "custom"} onClick={() => setActive("custom")} className={chip(active === "custom")}>
          Custom
        </button>
        <button type="button" role="radio" aria-checked={active === "none"} onClick={() => setActive("none")} className={chip(active === "none")}>
          No tip
        </button>
      </div>
      {active === "custom" && (
        <div className="mt-2 flex w-36 items-center gap-1 rounded-md border border-border bg-card px-3 py-1.5">
          <span className="text-sm text-muted-foreground">{currencySymbol}</span>
          <input
            aria-label="Custom tip amount"
            inputMode="decimal"
            value={customAmount}
            onChange={(e) => onCustomAmountChange?.(e.target.value)}
            placeholder="0.00"
            className={cn("w-full bg-transparent text-sm tabular-nums text-foreground outline-none placeholder:text-muted-foreground", FOCUS_RING)}
          />
        </div>
      )}
    </div>
  );
});
