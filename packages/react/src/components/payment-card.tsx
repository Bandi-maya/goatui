"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useFlip, useTilt } from "../lib/card-motion";

export interface PaymentCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  bank: string;
  cardType?: string;
  /** Last four digits; the rest is masked. */
  last4: string;
  holder: string;
  expires: string;
  cvv?: string;
  backNote?: string;
  flipped?: boolean;
  onFlippedChange?: (flipped: boolean) => void;
}

/** A bank card that tilts with the pointer and flips to the CVV side. */
const PaymentCard = React.forwardRef<HTMLDivElement, PaymentCardProps>(
  ({ bank, cardType = "Debit", last4, holder, expires, cvv, backNote, flipped, onFlippedChange, className, ...props }, ref) => {
    const flip = useFlip(flipped, onFlippedChange);
    const tilt = useTilt(11, 1.02);
    const face = "rounded-2xl [backface-visibility:hidden] overflow-hidden";
    return (
      <div ref={ref} className={cn("flex w-full max-w-[340px] flex-col items-center gap-4", className)} {...props}>
        <div className="w-full" {...tilt.handlers}>
          <div className="relative aspect-[1.586] w-full shadow-xl rounded-2xl" style={tilt.tiltStyle}>
            <div className="relative size-full [transform-style:preserve-3d]" style={{ transform: `rotateY(${flip.ry.toFixed(2)}deg)` }}>
              <div className={cn(face, "absolute inset-0 flex flex-col justify-between bg-primary p-5 text-primary-foreground")} inert={flip.flipped || undefined}>
                <div className="flex justify-between text-xs font-semibold uppercase tracking-wider">
                  <span>{bank}</span>
                  <span className="opacity-80">{cardType}</span>
                </div>
                <i aria-hidden="true" className="h-8 w-11 rounded-md bg-primary-foreground/30" />
                <span className="text-lg font-semibold tabular-nums tracking-[0.12em]">•••• •••• •••• {last4}</span>
                <div className="flex justify-between text-[11px]">
                  <span className="flex flex-col"><span className="text-[9px] uppercase opacity-70">Card holder</span>{holder.toUpperCase()}</span>
                  <span className="flex flex-col"><span className="text-[9px] uppercase opacity-70">Expires</span>{expires}</span>
                </div>
                <i aria-hidden="true" className="pointer-events-none absolute inset-0 mix-blend-soft-light" style={tilt.glareStyle} />
              </div>
              <div
                className={cn(face, "absolute inset-0 flex flex-col gap-3 border border-border bg-card text-card-foreground [transform:rotateY(180deg)]")}
                inert={!flip.flipped || undefined}
              >
                <i aria-hidden="true" className="mt-5 block h-9 w-full bg-foreground" />
                <div className="mx-5 flex items-center justify-between rounded bg-secondary px-3 py-2 text-xs text-secondary-foreground">
                  <span>{holder}</span>
                  {cvv ? <b className="tabular-nums">CVV {cvv}</b> : null}
                </div>
                {backNote ? <p className="px-5 text-[11px] leading-snug text-muted-foreground">{backNote}</p> : null}
              </div>
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={flip.toggle}
          aria-pressed={flip.flipped}
          className="inline-flex min-h-11 items-center rounded-full border border-border bg-card px-5 text-sm font-semibold text-foreground transition-transform active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          {flip.flipped ? "Show front" : "Flip for CVV"}
        </button>
      </div>
    );
  }
);
PaymentCard.displayName = "PaymentCard";

export { PaymentCard };
