"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export type OrderBookSide = "bid" | "ask";

export interface OrderBookDepthRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onDrag" | "onDragStart" | "onDragEnd" | "onDragOver" | "onAnimationStart" | "onAnimationEnd"> {
  side?: OrderBookSide;
  priceLabel?: string;
  amountLabel?: string;
  totalLabel?: string;
  depthPct?: number;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const OrderBookDepthRow = React.forwardRef<HTMLDivElement, OrderBookDepthRowProps>(
  ({ side = "bid", priceLabel = "69,10,500", amountLabel = "0.214", totalLabel = "14.8L", depthPct = 64, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const bid = side === "bid";

    return (
      <div
        ref={ref}
        className={cn("relative w-full max-w-[380px] overflow-hidden rounded-lg px-3 py-2", className)}
        {...props}
      >
        <motion.span
          aria-hidden="true"
          className={cn("absolute inset-y-0 right-0", bid ? "bg-success/10" : "bg-destructive/10")}
          initial={reduce ? false : { width: 0 }}
          animate={{ width: `${depthPct}%` }}
          transition={reduce ? { duration: 0 } : SPRING}
        />
        <span className="relative flex items-center justify-between text-xs tabular-nums">
          <span className={cn("font-bold", bid ? "text-success" : "text-destructive")}>{priceLabel}</span>
          <span className="text-foreground">{amountLabel}</span>
          <span className="text-muted-foreground">{totalLabel}</span>
        </span>
      </div>
    );
  }
);
OrderBookDepthRow.displayName = "OrderBookDepthRow";

export { OrderBookDepthRow };
