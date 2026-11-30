"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SeasonalDrinkCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Drink name. */
  name: string;
  description: string;
  price: number;
  /** Served hot, iced or both. */
  serve: "hot" | "iced" | "both";
  /** Last day text, for example Until 31 Dec. */
  until: string;
  currency?: string;
  onAdd?: () => void;
}

const S = { hot: "Hot", iced: "Iced", both: "Hot or iced" } as const;

/** A seasonal menu card. A Seasonal tag, the name, a line on the taste, how it is served in words, the end date, the price and an Add to order button. The cup mark is drawn, there are no photos. */
const SeasonalDrinkCard = React.forwardRef<HTMLDivElement, SeasonalDrinkCardProps>(({ name, description, price, serve, until, currency = "$", onAdd, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex w-full max-w-sm gap-3 rounded-md border border-border bg-card p-4", className)} {...props}>
    <span aria-hidden className="flex h-14 w-14 shrink-0 items-center justify-center rounded-md border-2 border-foreground text-foreground"><svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 9h12v5a5 5 0 01-5 5h-2a5 5 0 01-5-5zM17 10h1.5a2.5 2.5 0 010 5H17M9 3v3M13 3v3" /></svg></span>
    <div className="min-w-0 flex-1">
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Seasonal, {until}</p>
      <p className="text-base font-semibold text-foreground">{name}</p>
      <p className="text-sm text-foreground">{description}</p>
      <p className="mt-1 text-xs text-muted-foreground">{S[serve]}</p>
      <div className="mt-2 flex items-center justify-between gap-2">
        <p className="text-base font-semibold tabular-nums text-foreground">{currency}{price.toFixed(2)}</p>
        {onAdd && <button type="button" onClick={onAdd} className="inline-flex min-h-9 items-center justify-center rounded-md border-2 border-foreground px-3 text-sm font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:border-dashed disabled:border-border disabled:text-muted-foreground disabled:hover:bg-transparent">Add to order</button>}
      </div>
    </div>
  </div>
));
SeasonalDrinkCard.displayName = "SeasonalDrinkCard";

export { SeasonalDrinkCard };
