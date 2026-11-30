"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { fmtMoney } from "../lib/event-utils";

export interface SectionPrice {
  section: string;
  price: number;
  /** Tailwind token background class for the swatch, such as "bg-primary". */
  swatch?: string;
  soldOut?: boolean;
}

export interface SectionPriceLegendProps extends Omit<React.HTMLAttributes<HTMLUListElement>, "children"> {
  sections: readonly SectionPrice[];
  currency?: string;
}

/** Legend of sections and prices. Swatches are decoration: sold out is written. */
const SectionPriceLegend = React.forwardRef<HTMLUListElement, SectionPriceLegendProps>(({ sections, currency = "$", className, ...props }, ref) => (
  <ul ref={ref} aria-label="Section prices" className={cn("m-0 flex w-full max-w-[320px] list-none flex-col gap-1 p-0 text-sm text-card-foreground", className)} {...props}>
    {sections.map((s) => (
      <li key={s.section} className="flex min-h-9 items-center gap-2">
        <span aria-hidden="true" className={cn("size-3 shrink-0 rounded-sm border border-border", s.swatch ?? "bg-secondary")} />
        <span className="flex-1">{s.section}</span>
        <span className={cn("tabular-nums", s.soldOut && "text-muted-foreground line-through")}>{fmtMoney(s.price, currency)}</span>
        {s.soldOut ? <span className="text-xs font-semibold">Sold out</span> : null}
      </li>
    ))}
  </ul>
));
SectionPriceLegend.displayName = "SectionPriceLegend";

export { SectionPriceLegend };
