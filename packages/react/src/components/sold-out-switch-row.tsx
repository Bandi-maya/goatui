"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SoldOutSwitchRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  name: string;
  /** Price text. */
  price: string;
  soldOut?: boolean;
  defaultSoldOut?: boolean;
  onSoldOutChange?: (soldOut: boolean) => void;
}

/** A menu item row with a sold out switch. The switch is labelled Sold out and the row says Available or Sold out in words, the name is struck through when off the menu, and the switch has an on mark, so it does not rely on colour. */
const SoldOutSwitchRow = React.forwardRef<HTMLDivElement, SoldOutSwitchRowProps>(({ name, price, soldOut, defaultSoldOut = false, onSoldOutChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultSoldOut), off = soldOut ?? inner;
  return (
    <div ref={ref} className={cn("flex min-h-14 w-full max-w-md items-center gap-3 border-b border-border py-2", className)} {...props}>
      <div className="min-w-0 flex-1"><p className={cn("truncate text-sm font-semibold text-foreground", off && "line-through")}>{name}</p><p className="text-xs text-muted-foreground">{price}, {off ? "Sold out" : "Available"}</p></div>
      <button type="button" role="switch" aria-checked={off} aria-label={`${name} sold out`} onClick={() => { setInner(!off); onSoldOutChange?.(!off); }} className="flex min-h-10 items-center gap-2 rounded-md px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"><span className="text-xs font-semibold text-foreground">Sold out</span><span aria-hidden className={cn("relative h-6 w-11 rounded-md border-2 border-foreground transition-colors duration-200 motion-reduce:transition-none", off ? "bg-foreground" : "bg-transparent")}><span className={cn("absolute top-0.5 h-4 w-4 rounded-sm transition-[left] duration-200 motion-reduce:transition-none", off ? "left-6 bg-background" : "left-0.5 bg-foreground")} /></span></button>
    </div>
  );
});
SoldOutSwitchRow.displayName = "SoldOutSwitchRow";

export { SoldOutSwitchRow };
