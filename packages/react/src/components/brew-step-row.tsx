"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface BrewStepRowProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect"> {
  step: number;
  /** Step title, for example "Bloom". */
  heading: string;
  detail?: string;
  /** Coffee to water ratio text, for example "1:16". */
  ratio?: string;
  /** Water or dose text, for example "50 g water". */
  amount?: string;
  /** Step length in seconds. */
  seconds?: number;
  done?: boolean;
  onDoneChange?: (done: boolean) => void;
}

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;

/** One brew recipe step with ratio, amount and time. The done box is a real checkbox. */
export const BrewStepRow = React.forwardRef<HTMLDivElement, BrewStepRowProps>(({ step, heading, detail, ratio, amount, seconds, done = false, onDoneChange, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border flex w-full max-w-md items-start gap-3 rounded-xl border border-border bg-card p-3", done && "opacity-70", className)} {...props}>
    <span aria-hidden className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-muted text-xs font-bold tabular-nums text-foreground">{step}</span>
    <div className="min-w-0 flex-1">
      <p className={cn("m-0 text-sm font-semibold text-foreground", done && "line-through")}>{heading}</p>
      {detail && <p className="m-0 text-xs text-muted-foreground">{detail}</p>}
      <p className="m-0 mt-1 flex flex-wrap gap-x-3 text-xs tabular-nums text-muted-foreground">{ratio && <span>Ratio <strong className="text-foreground">{ratio}</strong></span>}{amount && <span>{amount}</span>}{seconds !== undefined && <span>{fmt(seconds)}</span>}</p>
    </div>
    {onDoneChange && <input type="checkbox" checked={done} onChange={(e) => onDoneChange(e.target.checked)} aria-label={label ?? `Step ${step} done`} className="m-0 mt-1 h-5 w-5 shrink-0 accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />}
  </div>
));
BrewStepRow.displayName = "BrewStepRow";
