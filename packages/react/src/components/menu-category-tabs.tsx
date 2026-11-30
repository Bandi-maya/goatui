"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { useControllable } from "../lib/select-shared";

export interface MenuCategory {
  id: string;
  name: string;
  count?: number;
}

export interface MenuCategoryTabsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  categories?: MenuCategory[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
}

/** Menu category tabs: horizontally scrollable tab strip with optional item counts. */
export const MenuCategoryTabs = React.forwardRef<HTMLDivElement, MenuCategoryTabsProps>(function MenuCategoryTabs(
  { className, categories = [], value, defaultValue, onValueChange, ...props }, ref
) {
  const [active, setActive] = useControllable<string | undefined>(value, defaultValue, (v) => { if (v != null) onValueChange?.(v); });
  return (
    <div ref={ref} role="tablist" aria-label="Menu categories" className={cn("flex w-full gap-1 overflow-x-auto rounded-full bg-muted p-1", className)} {...props}>
      {categories.map((c) => (
        <button
          key={c.id}
          type="button"
          role="tab"
          aria-selected={active === c.id}
          onClick={() => setActive(c.id)}
          className={cn(
            "shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm transition-colors duration-150 ease-out motion-reduce:transition-none",
            active === c.id ? "bg-card font-semibold text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground",
            FOCUS_RING
          )}
        >
          {c.name}
          {c.count != null && <span className={cn("ml-1.5 text-xs tabular-nums", active === c.id ? "text-muted-foreground" : "text-muted-foreground/70")}>{c.count}</span>}
        </button>
      ))}
    </div>
  );
});
