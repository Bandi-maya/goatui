"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { cardShell, focusRing, money, useControllable } from "../lib/np-utils";

export interface DonationAmountPickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children" | "onChange" | "defaultValue"> {
  amounts: readonly number[];
  value?: number | null;
  defaultValue?: number | null;
  onValueChange?: (amount: number | null) => void;
  currency?: string;
}

/** Preset gift amounts plus an "Other" field. Presets are a radio group with arrow keys. */
const DonationAmountPicker = React.forwardRef<HTMLDivElement, DonationAmountPickerProps>(({ amounts, value, defaultValue = null, onValueChange, currency = "$", className, ...props }, ref) => {
  const [v, setV] = useControllable<number | null>(value, defaultValue, onValueChange);
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const idx = amounts.indexOf(v as number);
  const tab = idx >= 0 ? idx : 0;
  const move = (to: number) => { const i = (to + amounts.length) % amounts.length; setV(amounts[i]); refs.current[i]?.focus(); };
  return (
    <div ref={ref} className={cn(cardShell, "max-w-[360px]", className)} {...props}>
      <div role="radiogroup" aria-label="Gift amount" className="grid grid-cols-3 gap-2">
        {amounts.map((a, i) => (
          <button key={a} ref={(el) => { refs.current[i] = el; }} type="button" role="radio" aria-checked={v === a} tabIndex={i === tab ? 0 : -1} onClick={() => setV(a)}
            onKeyDown={(e) => { if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); move(i + 1); } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); move(i - 1); } }}
            className={cn("min-h-11 rounded-xl border text-sm font-bold tabular-nums transition-transform active:scale-[0.96]", v === a ? "border-primary bg-primary text-primary-foreground" : "border-border bg-secondary text-secondary-foreground", focusRing)}>{money(a, currency)}</button>
        ))}
      </div>
      <label className="mt-3 block text-sm font-bold">Other amount
        <input type="number" min={1} inputMode="decimal" value={v !== null && idx < 0 ? v : ""} onChange={(e) => setV(e.target.value === "" ? null : Math.max(0, Number(e.target.value)))} className={cn("mt-1 block min-h-11 w-full rounded-xl border border-border bg-secondary px-3 text-sm font-normal tabular-nums text-secondary-foreground", focusRing)} />
      </label>
    </div>
  );
});
DonationAmountPicker.displayName = "DonationAmountPicker";

export { DonationAmountPicker };
