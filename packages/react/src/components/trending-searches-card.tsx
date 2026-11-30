"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ArrowDownIcon, ArrowUpIcon, MinusIcon } from "../lib/icons";

export interface TrendingSearch {
  id: string;
  query: string;
  searches: number;
  delta: "up" | "down" | "flat";
}

export interface TrendingSearchesCardProps extends React.HTMLAttributes<HTMLDivElement> {
  items?: TrendingSearch[];
  window?: string;
  onSearch?: (query: string) => void;
}

const DEFAULT_ITEMS: TrendingSearch[] = [
  { id: "tr-1", query: "monsoon sale", searches: 1284, delta: "up" },
  { id: "tr-2", query: "linen shirts", searches: 976, delta: "up" },
  { id: "tr-3", query: "gift cards", searches: 881, delta: "flat" },
  { id: "tr-4", query: "size guide", searches: 402, delta: "down" },
];

const DELTA_ICON = { up: ArrowUpIcon, down: ArrowDownIcon, flat: MinusIcon } as const;
const DELTA_TONE = { up: "text-success", down: "text-destructive", flat: "text-muted-foreground" } as const;

const TrendingSearchesCard = React.forwardRef<HTMLDivElement, TrendingSearchesCardProps>(
  ({ className, items = DEFAULT_ITEMS, window = "This week", onSearch, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
        "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
        className
      )}
      {...props}
    >
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-serif text-lg text-foreground">Trending searches</h3>
        <span className="text-[11px] text-muted-foreground">{window}</span>
      </div>
      <ol className="mt-2">
        {items.map((item, i) => {
          const Icon = DELTA_ICON[item.delta];
          return (
            <li key={item.id} className={cn(i > 0 && "border-t border-dashed border-border")}>
              <button
                type="button"
                onClick={() => onSearch?.(item.query)}
                className="flex w-full items-center gap-3 py-2 text-left transition-colors hover:bg-muted/60"
              >
                <span className="w-5 shrink-0 text-center font-serif text-sm text-muted-foreground">{i + 1}</span>
                <span className="min-w-0 flex-1 truncate text-sm text-foreground">{item.query}</span>
                <span className="shrink-0 text-[11px] tabular-nums text-muted-foreground">
                  {item.searches.toLocaleString("en-IN")}
                </span>
                <Icon className={cn("h-3.5 w-3.5 shrink-0", DELTA_TONE[item.delta])} aria-hidden />
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  )
);
TrendingSearchesCard.displayName = "TrendingSearchesCard";

export { TrendingSearchesCard };
