"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useFlip } from "../lib/card-motion";

export interface TransitPassProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  operator: string;
  fareType?: string;
  holder: string;
  number: string;
  /** Balance in minor-unit-free number, shown with `currency`. */
  balance: number;
  currency?: string;
  fare: number;
  autoTopUp?: string;
  onRide?: (balance: number) => void;
  flipped?: boolean;
  onFlippedChange?: (flipped: boolean) => void;
}

const btn =
  "inline-flex min-h-11 items-center rounded-full px-5 text-sm font-semibold transition-transform active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** A transit card with a balance side. Taking a ride deducts the fare. */
const TransitPass = React.forwardRef<HTMLDivElement, TransitPassProps>(
  ({ operator, fareType, holder, number, balance, currency = "$", fare, autoTopUp, onRide, flipped, onFlippedChange, className, ...props }, ref) => {
    const flip = useFlip(flipped, onFlippedChange);
    const [bal, setBal] = React.useState(balance);
    React.useEffect(() => setBal(balance), [balance]);
    const face = "rounded-2xl [backface-visibility:hidden] overflow-hidden";
    return (
      <div ref={ref} className={cn("flex w-full max-w-[340px] flex-col items-center gap-4", className)} {...props}>
        <div className="relative h-[200px] w-full shadow-lg rounded-2xl">
          <div className="relative size-full [transform-style:preserve-3d]" style={{ transform: `rotateY(${flip.ry.toFixed(2)}deg)` }}>
            <div className={cn(face, "absolute inset-0 flex flex-col justify-between bg-primary p-5 text-primary-foreground")} inert={flip.flipped || undefined}>
              <div className="flex justify-between text-xs font-semibold"><span>{operator}</span><span>{fareType}</span></div>
              <span className="text-lg font-semibold tracking-wide">{holder.toUpperCase()}</span>
              <div className="flex justify-between text-[11px] tabular-nums"><span>{number}</span><span className="opacity-80">tap &amp; go</span></div>
            </div>
            <div className={cn(face, "absolute inset-0 flex flex-col items-start justify-between border border-border bg-card p-5 text-card-foreground [transform:rotateY(180deg)]")} inert={!flip.flipped || undefined}>
              <span className="text-xs text-muted-foreground">Balance</span>
              <strong className="text-4xl font-bold tabular-nums" aria-live="polite">{currency}{bal.toFixed(2)}</strong>
              <button
                type="button"
                className={cn(btn, "bg-foreground text-background")}
                onClick={() => {
                  const next = Math.max(0, bal - fare);
                  setBal(next);
                  onRide?.(next);
                }}
              >
                Take a ride · {currency}{fare.toFixed(2)}
              </button>
              {autoTopUp ? <span className="text-[11px] text-muted-foreground">{autoTopUp}</span> : null}
            </div>
          </div>
        </div>
        <button type="button" onClick={flip.toggle} aria-pressed={flip.flipped} className={cn(btn, "border border-border")}>
          {flip.flipped ? "Show card" : "Balance"}
        </button>
      </div>
    );
  }
);
TransitPass.displayName = "TransitPass";

export { TransitPass };
