"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ArrowRightIcon, XIcon } from "../lib/icons";

export interface MoveToCartBarProps extends React.HTMLAttributes<HTMLDivElement> {
  selectedCount?: number;
  totalLabel?: string;
  onMoveAll?: () => void;
  onClear?: () => void;
}

const MoveToCartBar = React.forwardRef<HTMLDivElement, MoveToCartBarProps>(
  ({ className, selectedCount = 3, totalLabel = "Rs 6,740", onMoveAll, onClear, ...props }, ref) => {
    if (selectedCount <= 0) return null;
    return (
      <div
        ref={ref}
        role="region"
        aria-label="Selected saved items"
        className={cn(
          "flex w-full max-w-full items-center gap-3 rounded-md border border-border bg-card px-3 py-2",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <span className="text-sm text-muted-foreground">
          <span className="font-semibold tabular-nums text-foreground">{selectedCount}</span> selected
          <span className="hidden sm:inline"> · <span className="tabular-nums">{totalLabel}</span></span>
        </span>
        <span className="flex-1" />
        <button
          type="button"
          onClick={onClear}
          className="inline-flex items-center gap-1 rounded-md border border-border px-2 py-1 text-[11px] font-medium text-foreground transition-colors hover:bg-muted"
        >
          <XIcon className="h-3 w-3" aria-hidden />
          Clear
        </button>
        <button
          type="button"
          onClick={onMoveAll}
          className="inline-flex items-center gap-1 rounded-md bg-primary px-2.5 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Move to cart
          <ArrowRightIcon className="h-3.5 w-3.5" aria-hidden />
        </button>
      </div>
    );
  }
);
MoveToCartBar.displayName = "MoveToCartBar";

export { MoveToCartBar };
