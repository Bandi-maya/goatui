"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { MinusIcon, PlusIcon } from "../lib/icons";

/** How much free readers see before the paywall drops. */
export interface PaywallPreviewRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  initialParagraphs?: number;
  maxParagraphs?: number;
  onChange?: (paragraphs: number) => void;
}

export const PaywallPreviewRow = React.forwardRef<HTMLDivElement, PaywallPreviewRowProps>(
  function PaywallPreviewRow(
    {
      className,
      initialParagraphs = 2,
      maxParagraphs = 5,
      onChange,
      ...props
    },
    ref
  ) {
    const [paragraphs, setParagraphs] = React.useState(initialParagraphs);
    const set = (n: number) => {
      const next = Math.min(maxParagraphs, Math.max(1, n));
      setParagraphs(next);
      onChange?.(next);
    };

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Free preview</p>
        <div className="mt-3 flex items-center gap-2">
          <button
            type="button"
            aria-label="Fewer paragraphs"
            onClick={() => set(paragraphs - 1)}
            disabled={paragraphs <= 1}
            className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border bg-transparent text-foreground transition-colors hover:bg-muted active:scale-[0.97] motion-reduce:transition-none disabled:opacity-50"
          >
            <MinusIcon className="h-3.5 w-3.5" />
          </button>
          <span role="status" aria-live="polite" className="min-w-24 text-center text-sm font-semibold tabular-nums text-foreground">
            {paragraphs} {paragraphs === 1 ? "paragraph" : "paragraphs"} free
          </span>
          <button
            type="button"
            aria-label="More paragraphs"
            onClick={() => set(paragraphs + 1)}
            disabled={paragraphs >= maxParagraphs}
            className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border bg-transparent text-foreground transition-colors hover:bg-muted active:scale-[0.97] motion-reduce:transition-none disabled:opacity-50"
          >
            <PlusIcon className="h-3.5 w-3.5" />
          </button>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          Paid readers always get everything. The teaser is for everyone else.
        </p>
      </div>
    );
  }
);

export default PaywallPreviewRow;
