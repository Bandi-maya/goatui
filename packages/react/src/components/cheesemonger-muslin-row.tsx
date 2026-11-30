"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The wrapping cloths. */
export interface CheesemongerMuslinRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const CheesemongerMuslinRow = React.forwardRef<HTMLDivElement, CheesemongerMuslinRowProps>(
  function CheesemongerMuslinRow(
    {
      className,
      options = ["The muslin squares","The butter cloth","The stocking net"],
      initialOption = "The muslin squares",
      ...props
    },
    ref
  ) {
    const [option, setOption] = React.useState<string | null>(initialOption);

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
          <p className="text-sm font-medium text-foreground">The wrapping cloths</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            in the drawer
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The wrapping cloths stack in the drawer under the counter; the desk refolds them every evening.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {options.map((o) => (
            <button
              key={o}
              type="button"
              aria-pressed={option === o}
              onClick={() => setOption(o)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                option === o ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {o}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {option !== null
            ? option + ": " + (({ "The muslin squares":"for the soft rounds; lets them breathe on the way home.","The butter cloth":"for the farmhouse butter; damp, cool and old-fashioned.","The stocking net":"for the hanging truckles; keeps the flies off in the back room." } as Record<string, string>)[option] ?? "")
            : 'Pick the cloth for the drawer front; the delivery van comes at eight.'}
        </p>
      </div>
    );
  }
);

export default CheesemongerMuslinRow;
