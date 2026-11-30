"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ArrowRightIcon, XIcon } from "../lib/icons";

export interface BackInStockNoticeProps extends React.HTMLAttributes<HTMLDivElement> {
  product?: string;
  detail?: string;
  quantity?: number;
  onBuyNow?: () => void;
  onDismiss?: () => void;
}

const BackInStockNotice = React.forwardRef<HTMLDivElement, BackInStockNoticeProps>(
  (
    {
      className,
      product = "Linen shirt - ivory, M",
      detail = "12 units landed this morning. Sizes are moving fast.",
      quantity = 12,
      onBuyNow,
      onDismiss,
      ...props
    },
    ref
  ) => {
    const [dismissed, setDismissed] = React.useState(false);
    if (dismissed) return null;
    return (
      <div
        ref={ref}
        role="status"
        className={cn(
          "w-full max-w-full rounded-md border border-success/30 bg-success/5 p-3 sm:p-4",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-success/10 text-success">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
              <path d="M21 8v13H3V8" />
              <path d="M1 3h22v5H1z" />
              <path d="M10 12h4" />
            </svg>
          </span>
          <p className="min-w-0 flex-1 text-xs text-muted-foreground">
            <span className="font-medium text-foreground">Back in stock: {product}</span>
            <span className="block sm:inline">
              {" "}
              <span className="tabular-nums">{quantity}</span> units - {detail}
            </span>
          </p>
          <button
            type="button"
            onClick={onBuyNow}
            className="inline-flex shrink-0 items-center gap-1 rounded-md bg-success px-2.5 py-1 text-xs font-medium text-success-foreground transition-colors hover:bg-success/90"
          >
            Buy now
            <ArrowRightIcon className="h-3 w-3" aria-hidden />
          </button>
          <button
            type="button"
            aria-label="Dismiss restock notice"
            onClick={() => {
              setDismissed(true);
              onDismiss?.();
            }}
            className="shrink-0 rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <XIcon className="h-4 w-4" aria-hidden />
          </button>
        </div>
      </div>
    );
  }
);
BackInStockNotice.displayName = "BackInStockNotice";

export { BackInStockNotice };
