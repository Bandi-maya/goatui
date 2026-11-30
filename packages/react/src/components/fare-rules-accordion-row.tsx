"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { useControllable, ChevronDownIcon } from "../lib/select-shared";

export interface FareRule {
  label: string;
  value: string;
}

export interface FareRulesAccordionRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Fare name, e.g. "Economy Flexi". */
  title?: string;
  rules?: FareRule[];
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

/** Fare rules accordion row: expandable fare conditions (changes, refunds, baggage, miles). */
export const FareRulesAccordionRow = React.forwardRef<HTMLDivElement, FareRulesAccordionRowProps>(function FareRulesAccordionRow(
  { className, title, rules = [], open, defaultOpen = false, onOpenChange, ...props }, ref
) {
  const [expanded, setExpanded] = useControllable<boolean>(open, defaultOpen, onOpenChange);
  const panelId = React.useId();
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-xl border border-border bg-card text-card-foreground", className)} {...props}>
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={panelId}
        onClick={() => setExpanded(!expanded)}
        className={cn("flex w-full items-center justify-between gap-2 rounded-xl px-4 py-3 text-left", FOCUS_RING)}
      >
        <span className="truncate text-sm font-semibold text-foreground">{title}</span>
        <ChevronDownIcon className={cn("shrink-0 text-muted-foreground transition-transform duration-200 ease-out motion-reduce:transition-none", expanded && "rotate-180")} />
      </button>
      {expanded && (
        <dl id={panelId} className="space-y-1.5 border-t border-border px-4 py-3">
          {rules.map((r) => (
            <div key={r.label} className="flex items-baseline justify-between gap-3 text-xs">
              <dt className="shrink-0 text-muted-foreground">{r.label}</dt>
              <dd className="text-right text-foreground">{r.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
});
