"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface ReviewStep { id: string; title: string; /** Summary lines of what the customer chose. */ summary: string[]; /** Step has missing or invalid input. */ incomplete?: boolean }
export interface OrderReviewStepListProps extends Omit<LoaderBaseProps, "children" | "onChange"> {
  steps: ReviewStep[];
  onEdit: (id: string) => void;
}

/** Numbered list of checkout steps with their chosen values and an Edit action each. */
export const OrderReviewStepList = React.forwardRef<HTMLOListElement, OrderReviewStepListProps>(({ steps, onEdit, className, label, ...props }, ref) => (
  <ol ref={ref as React.Ref<HTMLOListElement>} aria-label={label ?? "Review your order"} className={cn("m-0 box-border grid w-full max-w-md list-none gap-2 p-0", className)} {...(props as React.OlHTMLAttributes<HTMLOListElement>)}>
    {steps.map((s, i) => (
      <li key={s.id} className="flex items-start gap-3 rounded-xl border border-border bg-card p-3">
        <span aria-hidden className={cn("flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold", s.incomplete ? "bg-destructive/15 text-destructive" : "bg-primary text-primary-foreground")}>{s.incomplete ? "!" : i + 1}</span>
        <div className="grid min-w-0 flex-1 gap-0.5"><span className="text-sm font-semibold text-foreground">{s.title}{s.incomplete && <span className="ml-2 text-xs font-normal text-destructive">Needs attention</span>}</span>{s.summary.map((l) => <span key={l} className="text-xs text-muted-foreground">{l}</span>)}</div>
        <button type="button" onClick={() => onEdit(s.id)} aria-label={`Edit ${s.title}`} className="h-7 shrink-0 appearance-none rounded-md border-0 bg-transparent px-2 text-xs font-medium text-primary hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Edit</button>
      </li>
    ))}
  </ol>
));
OrderReviewStepList.displayName = "OrderReviewStepList";
