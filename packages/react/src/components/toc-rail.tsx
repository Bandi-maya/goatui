"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TocRailItem {
  id: string;
  label: string;
  /** Heading level; 3 is indented under 2. Default 2. */
  level?: 2 | 3;
}

export interface TocRailProps extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
  "aria-label": string;
  title?: string;
  items?: TocRailItem[];
  /** Controlled active heading id. */
  activeId?: string;
  defaultActiveId?: string;
  onActiveIdChange?: (id: string) => void;
}

/** Sticky table-of-contents rail with an active-heading marker. */
const TocRail = React.forwardRef<HTMLElement, TocRailProps>(
  ({ className, "aria-label": ariaLabel, title = "On this page", items = [], activeId, defaultActiveId, onActiveIdChange, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultActiveId ?? items[0]?.id);
    const current = activeId ?? inner;
    const pick = (id: string) => {
      if (activeId === undefined) setInner(id);
      onActiveIdChange?.(id);
    };
    return (
      <nav ref={ref} aria-label={ariaLabel} className={cn("w-full lg:sticky lg:top-24", className)} {...props}>
        {title && <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{title}</p>}
        <ul className={cn("border-l border-border", title && "mt-3")}>
          {items.map((item) => {
            const active = item.id === current;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active ? "location" : undefined}
                  onClick={() => pick(item.id)}
                  className={cn(
                    "-ml-px flex min-h-9 items-center border-l-2 py-1 pr-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    item.level === 3 ? "pl-7" : "pl-4",
                    active
                      ? "border-primary font-medium text-foreground"
                      : "border-transparent text-muted-foreground hover:border-border hover:text-foreground"
                  )}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    );
  }
);
TocRail.displayName = "TocRail";

export { TocRail };
