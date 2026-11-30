"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface SpeciesSightingRowProps extends Base {
  /** Common name. */
  name: string;
  /** Latin name. */
  species?: string;
  /** ID confidence 0 to 100, from the app. */
  confidence: number;
  /** Count seen. */
  count?: number;
  onOpen?: () => void;
}

/** Sighting row with a confidence chip. The chip says High, Likely or Unsure and the percent. */
export const SpeciesSightingRow = React.forwardRef<HTMLDivElement, SpeciesSightingRowProps>(({ name, species, confidence, count, onOpen, className, label, ...props }, ref) => {
  const c = Math.min(100, Math.max(0, Math.round(confidence)));
  const band = c >= 85 ? "High" : c >= 60 ? "Likely" : "Unsure";
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1 overflow-hidden"><p className="m-0 truncate text-sm font-semibold text-foreground">{label ?? name}{count !== undefined && <span className="ml-1 font-medium text-muted-foreground">x{count}</span>}</p>{species && <p className="m-0 truncate text-xs italic text-muted-foreground">{species}</p>}</div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold tabular-nums text-foreground", c >= 85 ? "bg-success/15" : c >= 60 ? "bg-muted" : "bg-warning/20")}>{band} {c}%</span>
      {onOpen && <button type="button" onClick={onOpen} aria-label={`Open sighting: ${name}`} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Open</button>}
    </div>
  );
});
SpeciesSightingRow.displayName = "SpeciesSightingRow";
