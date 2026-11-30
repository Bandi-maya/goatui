"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface CartEmptyStateProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title"> {
  heading?: string;
  description?: string;
  onContinue: () => void;
  continueLabel?: string;
  /** Secondary action, for example "View saved items". */
  secondaryLabel?: string;
  onSecondary?: () => void;
}

/** Empty cart message with an inline bag illustration and next actions. */
export const CartEmptyState = React.forwardRef<HTMLDivElement, CartEmptyStateProps>(({ heading = "Your cart is empty", description = "Items you add will show up here.", onContinue, continueLabel = "Continue shopping", secondaryLabel, onSecondary, className, label, ...props }, ref) => (
  <div ref={ref} role="status" aria-label={label} className={cn("box-border grid w-full max-w-sm justify-items-center gap-2 rounded-xl border border-dashed border-border p-6 text-center", className)} {...props}>
    <svg aria-hidden width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-muted-foreground"><path d="M6 7h12l1 13H5L6 7Z" /><path d="M9 7a3 3 0 0 1 6 0" /></svg>
    <h3 className="m-0 text-base font-semibold text-foreground">{heading}</h3>
    <p className="m-0 text-sm text-muted-foreground">{description}</p>
    <div className="mt-2 flex flex-wrap justify-center gap-2">
      <button type="button" onClick={onContinue} className="h-9 appearance-none rounded-lg border-0 bg-primary px-4 text-sm font-semibold text-primary-foreground active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:active:scale-100">{continueLabel}</button>
      {secondaryLabel && onSecondary && <button type="button" onClick={onSecondary} className="h-9 appearance-none rounded-lg border border-border bg-transparent px-4 text-sm font-semibold text-foreground hover:bg-muted active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:active:scale-100">{secondaryLabel}</button>}
    </div>
  </div>
));
CartEmptyState.displayName = "CartEmptyState";
