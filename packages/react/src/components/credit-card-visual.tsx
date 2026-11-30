"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface CreditCardVisualProps extends React.HTMLAttributes<HTMLDivElement> {
  holder?: string;
  last4?: string;
  network?: string;
  expiry?: string;
  /** Data-driven gradient stops, e.g. ["hsl(221 83% 40%)", "hsl(221 83% 25%)"]. */
  gradient?: [string, string];
  frozen?: boolean;
  onFrozenChange?: (frozen: boolean) => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

/** Credit card visual with tilt-on-hover sheen and a frost overlay when frozen. */
const CreditCardVisual = React.forwardRef<HTMLDivElement, CreditCardVisualProps>(
  (
    { holder = "MEERA IYER", last4 = "4242", network = "VISA", expiry = "08/28", gradient = ["hsl(221 83% 45%)", "hsl(240 60% 22%)"], frozen = false, onFrozenChange, className, ...props },
    ref
  ) => {
    const reduce = useReducedMotion();
    const [isFrozen, setIsFrozen] = React.useState(frozen);

    return (
      <div ref={ref} className={cn("w-full max-w-sm", className)} {...props}>
        <motion.div
          whileHover={reduce ? undefined : { rotateX: 4, rotateY: -6, scale: 1.01 }}
          transition={SPRING}
          className="relative aspect-[8/5] overflow-hidden rounded-2xl p-5 text-white shadow-lg"
          style={{ backgroundColor: `${gradient[0]}` }}
        >
          <div className="flex items-start justify-between">
            <span className="h-8 w-11 rounded-md bg-white/25" aria-hidden />
            <span className="text-sm font-bold italic tracking-wider">{network}</span>
          </div>
          <p className="mt-6 font-mono text-lg tracking-[0.2em] tabular-nums" aria-label={`Card ending in ${last4}`}>
            •••• •••• •••• {last4}
          </p>
          <div className="mt-4 flex items-end justify-between text-xs">
            <div>
              <p className="text-[9px] uppercase tracking-wide text-white/60">Card holder</p>
              <p className="font-semibold tracking-wide">{holder}</p>
            </div>
            <div>
              <p className="text-[9px] uppercase tracking-wide text-white/60">Expires</p>
              <p className="font-semibold tabular-nums">{expiry}</p>
            </div>
          </div>
          {isFrozen ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={reduce ? { duration: 0 } : { duration: 0.25 }} className="absolute inset-0 flex items-center justify-center bg-white/30 backdrop-blur-sm">
              <span className="rounded-full bg-card px-3 py-1 text-xs font-bold text-foreground shadow">Frozen</span>
            </motion.div>
          ) : null}
        </motion.div>
        <button
          type="button"
          aria-pressed={isFrozen}
          onClick={() => {
            setIsFrozen((f) => {
              onFrozenChange?.(!f);
              return !f;
            });
          }}
          className="mt-2 text-xs font-semibold text-primary underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {isFrozen ? "Unfreeze card" : "Freeze card"}
        </button>
      </div>
    );
  }
);
CreditCardVisual.displayName = "CreditCardVisual";

export { CreditCardVisual };
