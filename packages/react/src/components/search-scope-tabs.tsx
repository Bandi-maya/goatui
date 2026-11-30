"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "../lib/utils";

export interface ScopeTab {
  id: string;
  label: string;
  count?: number;
}

export interface SearchScopeTabsProps {
  tabs?: ScopeTab[];
  value?: string;
  defaultValue?: string;
  onChange?: (id: string) => void;
  className?: string;
}

const DEFAULT_TABS: ScopeTab[] = [
  { id: "all", label: "All", count: 246 },
  { id: "docs", label: "Docs", count: 42 },
  { id: "components", label: "Components", count: 128 },
  { id: "blocks", label: "Blocks", count: 76 },
];

const SearchScopeTabs = React.forwardRef<HTMLDivElement, SearchScopeTabsProps>(
  ({ tabs = DEFAULT_TABS, value, defaultValue = "all", onChange, className }, ref) => {
    const [inner, setInner] = React.useState(defaultValue);
    const current = value ?? inner;
    const choose = (id: string) => {
      if (value === undefined) setInner(id);
      onChange?.(id);
    };

    return (
      <div ref={ref} role="tablist" aria-label="Search scope" className={cn("flex gap-1 border-b border-border", className)}>
        {tabs.map((tab) => {
          const on = tab.id === current;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => choose(tab.id)}
              className={cn(
                "relative flex items-center gap-1.5 px-3 py-2 text-xs font-medium",
                on ? "text-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {tab.label}
              {tab.count !== undefined ? (
                <span className={cn("rounded-full px-1.5 text-[10px]", on ? "bg-primary/15 text-foreground" : "bg-muted text-muted-foreground")}>
                  {tab.count}
                </span>
              ) : null}
              {on ? <motion.span layoutId={undefined} className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-primary" /> : null}
            </button>
          );
        })}
      </div>
    );
  },
);
SearchScopeTabs.displayName = "SearchScopeTabs";
export { SearchScopeTabs };
