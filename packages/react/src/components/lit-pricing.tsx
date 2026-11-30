"use client";
import * as React from "react";
import { cn } from "../lib/utils";
import { PricingCard, type PricingCardProps } from "./pricing-card";

export interface LitPricingProps extends PricingCardProps {
  /** Glow radius in px. */
  radius?: number;
}

/** PricingCard with a border that glows where the pointer is. The glow is off under reduced motion. */
const LitPricing = React.forwardRef<HTMLDivElement, LitPricingProps>(({ radius = 180, className, onPointerMove, onPointerLeave, style, ...props }, ref) => {
  const [pos, setPos] = React.useState<{ x: number; y: number } | null>(null);
  return (
    <div
      data-lit={pos ? "on" : "off"}
      className={cn("rounded-xl p-px", className)}
      style={{ backgroundColor: pos ? `hsl(var(--goat-primary) / 0.14)` : undefined, ...style }}
      onPointerMove={(e) => {
        onPointerMove?.(e as never);
        if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
        const r = e.currentTarget.getBoundingClientRect();
        setPos({ x: e.clientX - r.left, y: e.clientY - r.top });
      }}
      onPointerLeave={(e) => {
        onPointerLeave?.(e as never);
        setPos(null);
      }}
    >
      <PricingCard ref={ref} className="border-transparent" {...props} />
    </div>
  );
});
LitPricing.displayName = "LitPricing";
export { LitPricing };
