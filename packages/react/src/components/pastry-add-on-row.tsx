"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PastryAddOnRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue" | "title"> {
  /** Pastry name. */
  pastry: string;
  price: number;
  /** Pairing note, for example Goes with a flat white. */
  pairing?: string;
  /** Allergen text, for example Contains nuts. */
  allergens?: string;
  added?: boolean;
  defaultAdded?: boolean;
  onAddedChange?: (added: boolean) => void;
  currency?: string;
}

/** A pastry add-on row. The name, price, an optional pairing line and allergen line, and an Add toggle that turns to Added with a tick and aria-pressed. */
const PastryAddOnRow = React.forwardRef<HTMLDivElement, PastryAddOnRowProps>(({ pastry, price, pairing, allergens, added, defaultAdded = false, onAddedChange, currency = "$", className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultAdded);
  const on = added ?? inner;
  const toggle = () => { if (added === undefined) setInner(!on); onAddedChange?.(!on); };
  return (
    <div ref={ref} className={cn("flex items-center justify-between gap-3 rounded-md border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="min-w-0">
        <p className="text-sm font-semibold text-foreground">{pastry} <span className="font-normal tabular-nums">{currency}{price.toFixed(2)}</span></p>
        {pairing && <p className="text-xs text-muted-foreground">{pairing}</p>}
        {allergens && <p className="text-xs font-semibold text-foreground">{allergens}</p>}
      </div>
      <button type="button" aria-pressed={on} aria-label={`${on ? "Added" : "Add"} ${pastry}`} onClick={toggle} className={cn("inline-flex min-h-9 shrink-0 items-center gap-1 rounded-md border-2 border-foreground px-3 text-sm font-semibold transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", on ? "bg-foreground text-background" : "text-foreground hover:bg-muted")}>
        {on && <svg aria-hidden viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{on ? "Added" : "Add"}
      </button>
    </div>
  );
});
PastryAddOnRow.displayName = "PastryAddOnRow";

export { PastryAddOnRow };
