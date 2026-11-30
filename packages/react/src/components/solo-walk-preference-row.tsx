"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Walk alone, or happy in a small pack. */
export interface SoloWalkPreferenceRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  petName?: string;
  onChange?: (solo: boolean) => void;
}

export const SoloWalkPreferenceRow = React.forwardRef<HTMLDivElement, SoloWalkPreferenceRowProps>(
  function SoloWalkPreferenceRow(
    { className, petName = "Sample Dog", onChange, ...props },
    ref
  ) {
    const [solo, setSolo] = React.useState(true);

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
          <p className="text-sm font-medium text-foreground">Walks for {petName}</p>
          <button
            type="button"
            role="switch"
            aria-checked={solo}
            aria-label="Solo walks only"
            onClick={() => {
              setSolo(!solo);
              onChange?.(!solo);
            }}
            className={cn(
              "relative h-5 w-9 rounded-full transition-colors",
              solo ? "bg-primary" : "bg-muted"
            )}
          >
            <span
              className={cn(
                "absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-primary-foreground transition-transform",
                solo && "translate-x-4"
              )}
            />
          </button>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          {solo ? "Solo walks only." : "Happy in a pack of up to three."}
        </p>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {solo
            ? "Walkers never pair your dog with others."
            : "Pack walks cost less and add friends."}
        </p>
      </div>
    );
  }
);

export default SoloWalkPreferenceRow;
