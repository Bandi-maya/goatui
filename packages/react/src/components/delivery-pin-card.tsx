"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { focusRing, useControllable } from "../lib/ride-utils";

export interface DeliveryPinCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onChange"> {
  pin: string;
  courierName?: string;
  revealed?: boolean;
  defaultRevealed?: boolean;
  onRevealedChange?: (revealed: boolean) => void;
}

/** Handoff PIN for the courier. It can be hidden. The label spells digits out for screen readers. */
const DeliveryPinCard = React.forwardRef<HTMLDivElement, DeliveryPinCardProps>(({ pin, courierName, revealed, defaultRevealed = true, onRevealedChange, className, ...props }, ref) => {
  const [show, setShow] = useControllable(revealed, defaultRevealed, onRevealedChange);
  return (
    <div ref={ref} className={cn("w-full max-w-[320px] rounded-2xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <p className="text-sm text-muted-foreground">Delivery PIN</p>
      <p aria-label={show ? `PIN ${pin.split("").join(" ")}` : "PIN hidden"} className="font-mono text-4xl font-bold tracking-[0.4em] tabular-nums">{show ? pin : "•".repeat(pin.length)}</p>
      <p className="mt-1 text-xs text-muted-foreground">Give this PIN only to {courierName ?? "your courier"} at the door.</p>
      <button type="button" aria-pressed={show} onClick={() => setShow(!show)} className={cn("mt-2 min-h-11 rounded-full bg-secondary px-4 text-sm font-semibold text-secondary-foreground", focusRing)}>{show ? "Hide PIN" : "Show PIN"}</button>
    </div>
  );
});
DeliveryPinCard.displayName = "DeliveryPinCard";

export { DeliveryPinCard };
