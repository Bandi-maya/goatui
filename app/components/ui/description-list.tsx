"use client";

import * as React from "react";
import { clsx } from "clsx";

export interface DescriptionItem {
  id: string | number;
  term: string;
  description: string;
  mono?: boolean;
}

export interface DescriptionListProps extends React.HTMLAttributes<HTMLDivElement> {
  items?: DescriptionItem[];
  title?: string;
}

function defaultItems(): DescriptionItem[] {
  return [
    { id: 1, term: "Component", description: "RangeCalendar" },
    { id: 2, term: "Version", description: "2.4.0", mono: true },
    { id: 3, term: "License", description: "MIT" },
    { id: 4, term: "Updated", description: "Nov 28, 2026" },
    { id: 5, term: "Maintainer", description: "Bandi" },
    { id: 6, term: "Registry key", description: "range-calendar", mono: true },
  ];
}

// dl rows stack on narrow widths and split into term/description columns from sm up.
const DescriptionList = React.forwardRef<HTMLDivElement, DescriptionListProps>(
  ({ className, items = defaultItems(), title = "Details", ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={clsx(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-4",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <h3 className="mb-2 text-sm sm:text-base font-bold tracking-tight text-foreground">{title}</h3>
        <dl className="divide-y divide-border">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-0.5 py-2 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3"
            >
              <dt className="shrink-0 text-[10px] sm:text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                {item.term}
              </dt>
              <dd
                className={clsx(
                  "min-w-0 text-xs sm:text-sm font-semibold leading-snug text-foreground sm:text-right",
                  item.mono && "font-mono text-[11px] sm:text-xs"
                )}
              >
                {item.description}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    );
  }
);
DescriptionList.displayName = "DescriptionList";

export default DescriptionList;
