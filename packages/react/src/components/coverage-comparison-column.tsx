"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { cardShell, money, pillButton } from "../lib/ins-utils";

export interface CoverageItem {
  label: string;
  /** True, false, or a limit such as "Up to $50k". */
  included: boolean | string;
}

export interface CoverageComparisonColumnProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children"> {
  plan: string;
  price: number;
  period?: string;
  currency?: string;
  coverages: readonly CoverageItem[];
  recommended?: boolean;
  onSelect?: () => void;
}

/** One plan in a coverage comparison. Place several in a row. */
const CoverageComparisonColumn = React.forwardRef<HTMLDivElement, CoverageComparisonColumnProps>(({ plan, price, period = "mo", currency = "$", coverages, recommended, onSelect, className, ...props }, ref) => (
  <div ref={ref} className={cn(cardShell, "w-52", recommended && "border-primary", className)} {...props}>
    {recommended ? <span className="text-[11px] font-bold uppercase text-primary">Recommended</span> : null}
    <strong className="block text-sm">{plan}</strong>
    <span className="text-xl font-bold tabular-nums">{money(price, currency)}<span className="text-xs font-normal text-muted-foreground"> / {period}</span></span>
    <ul className="mt-3 divide-y divide-border text-sm">
      {coverages.map((c) => (
        <li key={c.label} className="flex justify-between gap-2 py-1.5">
          <span>{c.label}</span>
          <span className={cn("text-xs font-semibold", c.included ? "text-success" : "text-muted-foreground")}>{typeof c.included === "string" ? c.included : c.included ? "Included" : "Not included"}</span>
        </li>
      ))}
    </ul>
    {onSelect ? <button type="button" onClick={onSelect} className={cn(pillButton, "mt-3 w-full", recommended ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground")}>Choose {plan}</button> : null}
  </div>
));
CoverageComparisonColumn.displayName = "CoverageComparisonColumn";

export { CoverageComparisonColumn };
