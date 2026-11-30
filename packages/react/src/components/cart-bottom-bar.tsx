"use client";
import * as React from "react";
import { cn } from "../lib/utils";
import { Button } from "./button";

export interface CartBottomBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  itemCount: number;
  total: React.ReactNode;
  ctaLabel?: string;
  onCtaClick?: () => void;
  /** Line items shown when the bar is expanded. */
  children?: React.ReactNode;
  expanded?: boolean;
  defaultExpanded?: boolean;
  onExpandedChange?: (v: boolean) => void;
  /** Builds the "3 items" text. */
  countText?: (n: number) => string;
  position?: "sticky" | "fixed" | "absolute";
}

/** Cart summary bar with the item count and total. Tap the summary to expand the line items. Hidden when the cart is empty. */
const CartBottomBar = React.forwardRef<HTMLDivElement, CartBottomBarProps>(
  ({ itemCount, total, ctaLabel = "Checkout", onCtaClick, children, expanded, defaultExpanded = false, onExpandedChange, countText = (n) => `${n} ${n === 1 ? "item" : "items"}`, position = "sticky", className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultExpanded);
    const open = expanded ?? inner;
    if (itemCount <= 0) return null;
    return (
      <div ref={ref} data-expanded={open} className={cn("inset-x-0 bottom-0 z-40 border-t border-border bg-card text-card-foreground shadow-lg", position, className)} {...props}>
        {open && children ? <div id="cart-lines" className="max-h-48 overflow-y-auto border-b border-border px-4 py-3 text-sm">{children}</div> : null}
        <div className="flex items-center gap-3 px-4 py-3">
          <button type="button" aria-expanded={open} aria-controls={children ? "cart-lines" : undefined} disabled={!children} onClick={() => { setInner(!open); onExpandedChange?.(!open); }} className="min-w-0 flex-1 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <span className="block text-xs text-muted-foreground">{countText(itemCount)}{children ? (open ? " ▾" : " ▴") : ""}</span>
            <span className="block text-base font-semibold">{total}</span>
          </button>
          <Button onClick={onCtaClick}>{ctaLabel}</Button>
        </div>
      </div>
    );
  }
);
CartBottomBar.displayName = "CartBottomBar";
export { CartBottomBar };
