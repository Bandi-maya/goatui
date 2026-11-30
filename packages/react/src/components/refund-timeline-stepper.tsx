"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface RefundStep { id: string; label: string; /** Amount released at this step. */ amount?: number; /** Date or time text. */ when?: string }

export interface RefundTimelineStepperProps extends Omit<LoaderBaseProps, "children"> {
  steps: RefundStep[];
  /** Index of the current step. Earlier steps are done. */
  current: number;
  currency?: string;
  locale?: string;
}

/** Vertical refund timeline. Done steps are checked, the current step is marked, later steps are muted. */
export const RefundTimelineStepper = React.forwardRef<HTMLOListElement, RefundTimelineStepperProps>(({ steps, current, currency = "USD", locale = "en-US", className, label, ...props }, ref) => {
  const money = new Intl.NumberFormat(locale, { style: "currency", currency });
  return (
    <ol ref={ref as React.Ref<HTMLOListElement>} aria-label={label ?? "Refund progress"} className={cn("m-0 grid w-full max-w-md list-none gap-0 p-0", className)} {...(props as React.HTMLAttributes<HTMLOListElement>)}>
      {steps.map((s, i) => {
        const done = i < current, now = i === current;
        return (
          <li key={s.id} aria-current={now ? "step" : undefined} className="relative grid grid-cols-[1.5rem_1fr_auto] items-start gap-3 pb-4 last:pb-0">
            {i < steps.length - 1 && <span aria-hidden="true" className={cn("absolute left-[11px] top-6 h-[calc(100%-1.5rem)] w-0.5", done ? "bg-primary" : "bg-border")} />}
            <span aria-hidden="true" className={cn("z-10 grid size-6 place-items-center rounded-full text-[11px] font-bold", done ? "bg-primary text-primary-foreground" : now ? "border-2 border-primary bg-background text-primary" : "border border-border bg-background text-muted-foreground")}>{done ? "✓" : i + 1}</span>
            <span className="grid gap-0.5"><span className={cn("text-sm font-medium", done || now ? "text-foreground" : "text-muted-foreground")}>{s.label}<span className="sr-only">{done ? ", done" : now ? ", current" : ", upcoming"}</span></span>{s.when && <span className="text-xs text-muted-foreground">{s.when}</span>}</span>
            {s.amount !== undefined && <span className={cn("text-sm font-semibold tabular-nums", done ? "text-success" : "text-muted-foreground")}>{money.format(s.amount)}</span>}
          </li>
        );
      })}
    </ol>
  );
});
RefundTimelineStepper.displayName = "RefundTimelineStepper";
