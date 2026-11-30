"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface LabResult {
  id: string;
  test: string;
  /** e.g. "5.4". */
  value: string;
  unit?: string;
  /** Preformatted, e.g. "4.0 - 5.9". */
  referenceRange?: string;
  flag?: "normal" | "high" | "low";
  /** Preformatted, e.g. "24 Nov 2026". */
  date?: string;
}

export interface LabResultRowProps extends Omit<React.HTMLAttributes<HTMLLIElement>, "onSelect"> {
  result: LabResult;
  onSelect?: (id: string) => void;
}

const FLAG: Record<string, string> = {
  normal: "bg-success/10 text-success",
  high: "bg-destructive/10 text-destructive",
  low: "bg-warning/10 text-warning",
};

/** One lab result row: test, value, reference range and flag. */
export const LabResultRow = React.forwardRef<HTMLLIElement, LabResultRowProps>(function LabResultRow({ className, result, onSelect, ...props }, ref) {
  return (
    <li ref={ref} className={cn("flex items-center gap-3 p-4", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-foreground">{result.test}</p>
        <p className="text-xs text-muted-foreground">
          {result.referenceRange && <span className="tabular-nums">Range {result.referenceRange}{result.unit && ` ${result.unit}`}</span>}
          {result.referenceRange && result.date && " · "}
          {result.date && <span className="tabular-nums">{result.date}</span>}
        </p>
      </div>
      <p className="shrink-0 text-sm font-semibold tabular-nums text-foreground">{result.value}{result.unit && <span className="ms-0.5 text-xs font-normal text-muted-foreground">{result.unit}</span>}</p>
      {result.flag && <span className={cn("w-16 shrink-0 rounded-full px-2 py-0.5 text-center text-xs font-semibold capitalize", FLAG[result.flag])}>{result.flag}</span>}
      {onSelect && (
        <button type="button" onClick={() => onSelect(result.id)} className={cn("min-h-9 shrink-0 rounded-lg border border-border px-3 text-xs font-medium text-foreground transition-colors hover:bg-muted", FOCUS_RING)}>
          View
        </button>
      )}
    </li>
  );
});

export interface LabResultListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSelect" | "results"> {
  title?: string;
  results?: LabResult[];
  onSelect?: (id: string) => void;
  emptyMessage?: React.ReactNode;
}

/** Lab results: a titled list of LabResultRow items. */
export const LabResultList = React.forwardRef<HTMLDivElement, LabResultListProps>(function LabResultList(
  { className, title = "Lab results", results = [], onSelect, emptyMessage = "No results", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full", className)} {...props}>
      <h3 className="mb-3 text-sm font-semibold text-foreground">{title}</h3>
      {results.length === 0 ? (
        <p className="py-6 text-center text-sm text-muted-foreground">{emptyMessage}</p>
      ) : (
        <ul className="divide-y divide-border rounded-xl border border-border bg-card text-card-foreground">
          {results.map((r) => <LabResultRow key={r.id} result={r} onSelect={onSelect} />)}
        </ul>
      )}
    </div>
  );
});
