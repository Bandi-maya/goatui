"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { SearchIcon, XIcon } from "../lib/icons";
import { Button } from "./button";

export interface NoResultsStateProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  query?: string;
  title?: string;
  suggestions?: string[];
  tips?: string[];
  clearLabel?: string;
  onSuggestion?: (term: string) => void;
  onClearFilters?: () => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const DEFAULT_SUGGESTIONS = ["invoices", "invoice templates", "billing"];
const DEFAULT_TIPS = ["Check the spelling", "Try fewer or more general words", "Remove filters to widen the search"];

const NoResultsState = React.forwardRef<HTMLDivElement, NoResultsStateProps>(
  ({
    query = "",
    title = "No results",
    suggestions = DEFAULT_SUGGESTIONS,
    tips = DEFAULT_TIPS,
    clearLabel = "Clear filters",
    onSuggestion,
    onClearFilters,
    className,
    ...props
  }, ref) => {
    const reduce = useReducedMotion();

    return (
      <div ref={ref} className={cn("flex w-full max-w-sm flex-col items-center rounded-2xl border border-border bg-card px-6 py-8 text-center shadow-sm", className)} {...props}>
        <motion.span
          initial={reduce ? false : { rotate: -8, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          transition={reduce ? { duration: 0 } : SPRING}
          className="flex h-14 w-14 items-center justify-center rounded-full bg-muted text-muted-foreground"
        >
          <SearchIcon className="h-6 w-6" />
        </motion.span>
        <p className="mt-4 font-semibold tracking-tight">{title}</p>
        {query ? (
          <p className="mt-1 text-sm text-muted-foreground">
            Nothing matches <span className="font-medium text-foreground">&#8220;{query}&#8221;</span>.
          </p>
        ) : null}

        {suggestions.length ? (
          <div className="mt-4">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Did you mean</p>
            <div className="mt-2 flex flex-wrap justify-center gap-1.5">
              {suggestions.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => onSuggestion?.(term)}
                  className="rounded-full border border-border bg-muted/40 px-3 py-1 text-xs font-medium hover:bg-muted"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        ) : null}

        <ul className="mt-4 grid gap-1 text-left text-xs text-muted-foreground">
          {tips.map((tip) => (
            <li key={tip} className="flex items-start gap-1.5">
              <span aria-hidden className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-muted-foreground/50" />
              {tip}
            </li>
          ))}
        </ul>

        <Button variant="outline" size="sm" className="mt-5" onClick={onClearFilters}>
          <XIcon className="mr-1 h-3.5 w-3.5" />
          {clearLabel}
        </Button>
      </div>
    );
  }
);
NoResultsState.displayName = "NoResultsState";

export { NoResultsState };
