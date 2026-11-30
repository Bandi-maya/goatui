"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Where the house keys are: with the sitter, or back with you. */
export interface PetSitterKeyHandoffRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  sitterName?: string;
  keyLabel?: string;
  onChange?: (withSitter: boolean) => void;
}

export const PetSitterKeyHandoffRow = React.forwardRef<HTMLDivElement, PetSitterKeyHandoffRowProps>(
  function PetSitterKeyHandoffRow(
    {
      className,
      sitterName = "Sample Sitter",
      keyLabel = "Front door + mailbox key",
      onChange,
      ...props
    },
    ref
  ) {
    const [withSitter, setWithSitter] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">{keyLabel}</p>
          <span
            className={cn(
              "shrink-0 rounded-full px-2 py-0.5 text-xs",
              withSitter ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
            )}
          >
            {withSitter ? `With ${sitterName}` : "With you"}
          </span>
        </div>
        <button
          type="button"
          onClick={() => {
            setWithSitter(!withSitter);
            onChange?.(!withSitter);
          }}
          className="mt-3 rounded-md border border-border bg-transparent px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted active:scale-[0.97] motion-reduce:transition-none"
        >
          {withSitter ? "Mark keys returned" : "Hand keys to sitter"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {withSitter
            ? `${sitterName} confirmed the handoff. Both sides see this.`
            : "Log the handoff so everyone knows where the keys are."}
        </p>
      </div>
    );
  }
);

export default PetSitterKeyHandoffRow;
