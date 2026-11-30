"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

const money = (n: number, currency: string, locale: string) => new Intl.NumberFormat(locale, { style: "currency", currency }).format(n);
export interface GiftWrapToggleRowProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title"> {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  /** Extra cost. 0 shows Free. */
  price?: number;
  description?: string;
  currency?: string;
  locale?: string;
}

/** Switch row for adding gift wrap, with its price. */
export const GiftWrapToggleRow = React.forwardRef<HTMLDivElement, GiftWrapToggleRowProps>(({ checked, onCheckedChange, price = 0, description = "Wrapped with a handwritten note slot", currency = "USD", locale = "en-US", className, label, ...props }, ref) => {
  const id = React.useId();
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-md items-center justify-between gap-3 rounded-xl border border-border bg-card p-3", className)} {...props}>
      <div className="grid min-w-0"><span id={id} className="text-sm font-semibold text-foreground">{label ?? "Gift wrap"} <span className="font-normal tabular-nums text-muted-foreground">{price === 0 ? "Free" : "+" + money(price, currency, locale)}</span></span><span className="text-xs text-muted-foreground">{description}</span></div>
      <button type="button" role="switch" aria-checked={checked} aria-labelledby={id} onClick={() => onCheckedChange(!checked)} className={cn("relative h-6 w-11 shrink-0 appearance-none rounded-full border-0 p-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none", checked ? "bg-primary" : "bg-muted-foreground/40")}><span className={cn("absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-primary-foreground shadow transition-transform motion-reduce:transition-none", checked ? "translate-x-5" : "translate-x-0")} /></button>
    </div>
  );
});
GiftWrapToggleRow.displayName = "GiftWrapToggleRow";
