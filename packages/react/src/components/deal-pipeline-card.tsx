"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface DealPipelineCardProps extends Omit<LoaderBaseProps, "children" | "title"> {
  name: string;
  account: string;
  /** Deal value in whole currency units. */
  value: number;
  currency?: string;
  stages: string[];
  /** Index of the current stage in `stages`. */
  stageIndex: number;
  owner?: string;
  /** Close date text. */
  closeDate?: string;
  /** Win probability 0 to 100. */
  probability?: number;
  onStageChange?: (index: number) => void;
}

/** Deal card with value, owner, close date and a stage rail you can click to move the deal. */
export const DealPipelineCard = React.forwardRef<HTMLDivElement, DealPipelineCardProps>(
  ({ name, account, value, currency = "USD", stages, stageIndex, owner, closeDate, probability, onStageChange, className, label, ...props }, ref) => (
    <article ref={ref} aria-label={label ?? `${name}, ${account}`} className={cn("box-border w-full max-w-sm rounded-xl border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-start justify-between gap-3">
        <div className="grid min-w-0 gap-0.5">
          <h3 className="m-0 truncate text-sm font-semibold text-foreground">{name}</h3>
          <p className="m-0 truncate text-xs text-muted-foreground">{account}</p>
        </div>
        <span className="shrink-0 text-base font-semibold tabular-nums text-foreground">{new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: 0 }).format(value)}</span>
      </div>
      <ol className="m-0 mt-3 flex list-none gap-1 p-0" aria-label="Stage">
        {stages.map((s, i) => (
          <li key={s} className="min-w-0 flex-1">
            <button type="button" aria-label={s} aria-current={i === stageIndex ? "step" : undefined} disabled={!onStageChange} onClick={() => onStageChange?.(i)} className="group grid w-full appearance-none gap-1 border-0 bg-transparent p-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-default">
              <span className={cn("h-1.5 rounded-full transition-colors", i <= stageIndex ? "bg-primary" : "bg-muted group-enabled:group-hover:bg-primary/30")} />
              <span className={cn("truncate text-[10px]", i === stageIndex ? "font-semibold text-foreground" : "text-muted-foreground")}>{s}</span>
            </button>
          </li>
        ))}
      </ol>
      {(owner || closeDate || probability !== undefined) && (
        <p className="m-0 mt-3 flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
          {owner && <span>Owner {owner}</span>}
          {closeDate && <span>Closes {closeDate}</span>}
          {probability !== undefined && <span className="tabular-nums">{probability}% likely</span>}
        </p>
      )}
    </article>
  ),
);
DealPipelineCard.displayName = "DealPipelineCard";
