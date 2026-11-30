"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "../lib/utils";
import { springSoft, type LoaderBaseProps } from "../lib/loader-utils";

export interface Territory {
  id: string;
  name: string;
  owner: string;
  accounts: number;
  /** Quota attainment percent. Can exceed 100. */
  attainment: number;
}
export interface TerritoryListProps extends Omit<LoaderBaseProps, "children" | "onSelect"> {
  territories: Territory[];
  selectedId?: string | null;
  onSelect?: (id: string) => void;
}

/** Territories with owner, account count and a quota attainment bar. */
export const TerritoryList = React.forwardRef<HTMLDivElement, TerritoryListProps>(({ territories, selectedId, onSelect, className, label = "Territories", ...props }, ref) => (
  <div ref={ref} role="list" aria-label={label} className={cn("box-border grid w-full max-w-md gap-1.5", className)} {...props}>
    {territories.map((t) => {
      const on = selectedId === t.id;
      const pct = Math.max(0, t.attainment);
      return (
        <button key={t.id} role="listitem" type="button" aria-pressed={on} onClick={() => onSelect?.(t.id)} className={cn("box-border grid w-full appearance-none gap-2 rounded-xl border bg-card px-3 py-2.5 text-left transition-[border-color,transform] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:active:scale-100", on ? "border-primary" : "border-border")}>
          <span className="flex items-baseline justify-between gap-2">
            <span className="truncate text-sm font-semibold text-foreground">{t.name}</span>
            <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{t.accounts} accounts</span>
          </span>
          <span className="flex items-center gap-2">
            <span className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-muted" aria-hidden="true">
              <motion.span className={cn("absolute inset-y-0 left-0 w-full origin-left rounded-full", pct >= 100 ? "bg-success" : pct >= 60 ? "bg-primary" : "bg-warning")} initial={{ scaleX: 0 }} animate={{ scaleX: Math.min(1, pct / 100) }} transition={springSoft} />
            </span>
            <span className="w-10 text-right text-xs font-semibold tabular-nums text-foreground">{Math.round(pct)}%</span>
          </span>
          <span className="text-[11px] text-muted-foreground">{t.owner}</span>
        </button>
      );
    })}
  </div>
));
TerritoryList.displayName = "TerritoryList";
