"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface StickyCartBarPropsHx extends Omit<LoaderBaseProps, "children" | "onChange" | "title"> {
  title: string;
  /** Formatted price text. */
  priceText: string;
  /** Selected options text, for example "Sand, M". */
  optionsText?: string;
  onAddToCart: () => void;
  addLabel?: string;
  disabled?: boolean;
  /** Reason shown instead of options when disabled. */
  disabledReason?: string;
  /** Hidden when false, for use with an in-view observer. Default true. */
  visible?: boolean;
  /** Use "sticky" in a scroller or "fixed" for the viewport. Default sticky. */
  position?: "sticky" | "fixed";
}

/** Bottom bar that keeps the price and Add to cart in reach while scrolling. */
export const StickyCartBarHx = React.forwardRef<HTMLDivElement, StickyCartBarPropsHx>(({ title, priceText, optionsText, onAddToCart, addLabel = "Add to cart", disabled, disabledReason, visible = true, position = "sticky", className, label, ...props }, ref) => (
  <div ref={ref} role="region" aria-label={label ?? "Add to cart"} aria-hidden={!visible || undefined} className={cn("box-border inset-x-0 bottom-0 z-20 flex w-full items-center gap-3 border-t border-border bg-background/95 px-4 py-2.5 transition-transform duration-200 motion-reduce:transition-none", position === "fixed" ? "fixed" : "sticky", visible ? "translate-y-0" : "pointer-events-none translate-y-full", className)} {...props}>
    <div className="grid min-w-0 flex-1"><span className="truncate text-sm font-semibold text-foreground">{title}</span><span className="truncate text-xs text-muted-foreground">{disabled && disabledReason ? disabledReason : optionsText}</span></div>
    <span className="shrink-0 text-base font-bold tabular-nums text-foreground">{priceText}</span>
    <button type="button" disabled={disabled} tabIndex={visible ? 0 : -1} onClick={onAddToCart} className="h-10 shrink-0 appearance-none rounded-lg border-0 bg-primary px-4 text-sm font-semibold text-primary-foreground transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50 motion-reduce:active:scale-100">{addLabel}</button>
  </div>
));
StickyCartBarHx.displayName = "StickyCartBarHx";
