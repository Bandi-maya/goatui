"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { ChevronRightIcon, SearchIcon, XIcon } from "../lib/icons";

export interface EmptySearchStateProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  title?: string;
  description?: string;
  recentSearches?: string[];
  popularSearches?: string[];
  onSelect?: (term: string) => void;
  onRemoveRecent?: (term: string) => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const DEFAULT_RECENT = ["quarterly report", "design tokens", "invoice template"];
const DEFAULT_POPULAR = ["Getting started", "Keyboard shortcuts", "Billing", "Integrations"];

const EmptySearchState = React.forwardRef<HTMLDivElement, EmptySearchStateProps>(
  ({
    title = "Search everything",
    description = "Projects, people, files and settings - one box.",
    recentSearches = DEFAULT_RECENT,
    popularSearches = DEFAULT_POPULAR,
    onSelect,
    onRemoveRecent,
    className,
    ...props
  }, ref) => {
    const reduce = useReducedMotion();

    return (
      <div ref={ref} className={cn("w-full max-w-md rounded-2xl border border-border bg-card p-5 shadow-sm", className)} {...props}>
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-muted text-muted-foreground">
            <SearchIcon className="h-4.5 w-4.5" />
          </span>
          <div>
            <p className="font-semibold tracking-tight">{title}</p>
            <p className="text-xs text-muted-foreground">{description}</p>
          </div>
        </div>

        {recentSearches.length ? (
          <>
            <p className="mt-4 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Recent</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {recentSearches.map((term) => (
                <span key={term} className="group inline-flex items-center gap-1 rounded-full border border-border bg-muted/40 pl-3 pr-1.5 py-1 text-xs">
                  <button type="button" onClick={() => onSelect?.(term)} className="hover:underline">{term}</button>
                  <button type="button" aria-label={`Remove "${term}" from recent`} onClick={() => onRemoveRecent?.(term)} className="rounded-full p-0.5 text-muted-foreground hover:bg-muted hover:text-foreground">
                    <XIcon className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
          </>
        ) : null}

        {popularSearches.length ? (
          <>
            <p className="mt-4 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Popular</p>
            <ul className="mt-1 divide-y divide-border">
              {popularSearches.map((term, i) => (
                <motion.li
                  key={term}
                  initial={reduce ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...(reduce ? { duration: 0 } : SPRING), delay: reduce ? 0 : i * 0.04 }}
                >
                  <button type="button" onClick={() => onSelect?.(term)} className="flex w-full items-center gap-2 py-2 text-left text-sm hover:text-primary">
                    <SearchIcon className="h-3.5 w-3.5 text-muted-foreground" />
                    <span className="flex-1">{term}</span>
                    <ChevronRightIcon className="h-3.5 w-3.5 text-muted-foreground" />
                  </button>
                </motion.li>
              ))}
            </ul>
          </>
        ) : null}
      </div>
    );
  }
);
EmptySearchState.displayName = "EmptySearchState";

export { EmptySearchState };
