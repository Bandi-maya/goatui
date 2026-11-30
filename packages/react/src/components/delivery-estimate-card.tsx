"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DeliveryMethod { id: string; label: string; /** Date or range, such as "Thu 3 to Fri 4 Dec". */ arrives: string; /** Price text, such as "Free" or "$4.99". */ price: string }
export interface DeliveryEstimateCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  methods: readonly DeliveryMethod[];
  /** Place the estimate is for. */
  destination: string;
  /** Order cut off note, such as "Order within 2 h 10 min for same day dispatch". */
  cutoffNote?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  onChangeDestination?: () => void;
}

/** Delivery choices for the product page. Each method shows the arrival date and price in words, and the chosen one gets a filled dot and a heavier border. */
const DeliveryEstimateCard = React.forwardRef<HTMLDivElement, DeliveryEstimateCardProps>(({ methods, destination, cutoffNote, value, defaultValue, onValueChange, onChangeDestination, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultValue ?? methods[0]?.id), cur = value ?? inner;
  const pick = (id: string) => { setInner(id); onValueChange?.(id); };
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-start justify-between gap-3">
        <div><p className="text-sm font-semibold text-foreground">Delivery estimate</p><p className="text-sm text-muted-foreground">To {destination}</p></div>
        {onChangeDestination && <button type="button" onClick={onChangeDestination} className={cn("min-h-10 rounded-md px-2 text-sm font-medium text-foreground underline underline-offset-4", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}>Change</button>}
      </div>
      <div role="radiogroup" aria-label="Delivery method" className="mt-3 flex flex-col gap-2">
        {methods.map((m) => {
          const on = m.id === cur;
          return (
            <button key={m.id} type="button" role="radio" aria-checked={on} onClick={() => pick(m.id)} className={cn("flex min-h-14 items-center gap-3 rounded-md border-2 px-3 py-2 text-left active:scale-[0.98]", on ? "border-foreground" : "border-border", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}>
              <span aria-hidden className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-foreground">{on && <span className="h-2.5 w-2.5 rounded-full bg-foreground" />}</span>
              <span className="flex-1"><span className="block text-sm font-medium text-foreground">{m.label}</span><span className="block text-sm text-muted-foreground">Arrives {m.arrives}</span></span>
              <span className="text-sm font-semibold tabular-nums text-foreground">{m.price}</span>
            </button>
          );
        })}
      </div>
      {cutoffNote && <p className="mt-3 text-xs text-muted-foreground">{cutoffNote}</p>}
    </div>
  );
});
DeliveryEstimateCard.displayName = "DeliveryEstimateCard";

export { DeliveryEstimateCard };
