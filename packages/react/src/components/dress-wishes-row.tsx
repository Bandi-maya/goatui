"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The family's dress wishes for the day. */
export interface DressWishesRowProps extends React.HTMLAttributes<HTMLDivElement> {
  wish?: string;
  detail?: string;
}

export const DressWishesRow = React.forwardRef<HTMLDivElement, DressWishesRowProps>(
  function DressWishesRow(
    {
      className,
      wish = "Bright colours welcome",
      detail = "Arthur loved his garden. The family ask you to wear a splash of colour, a flower, or his favourite yellow, rather than black.",
      ...props
    },
    ref
  ) {
    const [noted, setNoted] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium text-foreground">What to wear</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            From the family
          </span>
        </div>
        <p className="mt-2 text-sm font-medium text-foreground">{wish}</p>
        <p className="mt-1 text-xs text-muted-foreground">{detail}</p>
        <button
          type="button"
          aria-pressed={noted}
          onClick={() => setNoted((v) => !v)}
          className={cn(
            "mt-3 rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            noted ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {noted ? "Noted, thank you" : "Note this for me"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {noted ? "Saved. It will sit with your service details." : "There is no obligation; the family simply want you comfortable."}
        </p>
      </div>
    );
  }
);

export default DressWishesRow;
