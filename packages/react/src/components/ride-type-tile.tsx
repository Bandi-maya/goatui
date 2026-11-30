"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { focusRing, fmtMoney, useControllable } from "../lib/ride-utils";

export interface RideTypeTileProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children" | "onChange"> {
  name: string;
  price: number;
  etaMinutes?: number;
  seats?: number;
  currency?: string;
  selected?: boolean;
  defaultSelected?: boolean;
  onSelectedChange?: (selected: boolean) => void;
}

/** A ride option tile with price, pickup time and seats. A toggle button that says Selected in words. */
const RideTypeTile = React.forwardRef<HTMLButtonElement, RideTypeTileProps>(({ name, price, etaMinutes, seats, currency = "$", selected, defaultSelected = false, onSelectedChange, className, onClick, ...props }, ref) => {
  const [on, setOn] = useControllable(selected, defaultSelected, onSelectedChange);
  return (
    <button ref={ref} type="button" aria-pressed={on} onClick={(e) => { onClick?.(e); if (!e.defaultPrevented) setOn(!on); }} className={cn("flex min-h-11 w-full max-w-[380px] items-center justify-between gap-3 rounded-2xl border-2 bg-card p-3 text-left text-card-foreground transition-transform active:scale-[0.98] motion-reduce:transition-none", on ? "border-primary" : "border-border", focusRing, className)} {...props}>
      <span className="text-sm"><strong className="block">{name}</strong><span className="text-muted-foreground">{[etaMinutes !== undefined ? `${etaMinutes} min away` : "", seats ? `${seats} seats` : ""].filter(Boolean).join(" · ")}</span></span>
      <span className="text-right"><span className="block font-semibold tabular-nums">{fmtMoney(price, currency)}</span>{on ? <span className="text-xs font-bold">Selected</span> : null}</span>
    </button>
  );
});
RideTypeTile.displayName = "RideTypeTile";

export { RideTypeTile };
