"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** When your regular walker is out, this person already knows your dog. */
export interface BackupWalkerRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onApprove"> {
  primaryName?: string;
  backupName?: string;
  walksTogether?: number;
  onApprove?: () => void;
}

export const BackupWalkerRow = React.forwardRef<HTMLDivElement, BackupWalkerRowProps>(
  function BackupWalkerRow(
    {
      className,
      primaryName = "Sample Walker",
      backupName = "Sample Backup",
      walksTogether = 6,
      onApprove,
      ...props
    },
    ref
  ) {
    const [approved, setApproved] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Backup walker</p>
        <p className="mt-1 text-xs text-muted-foreground">
          {backupName} has walked your dog with {primaryName} {walksTogether} times.
        </p>
        <button
          type="button"
          aria-pressed={approved}
          onClick={() => {
            setApproved(!approved);
            if (!approved) onApprove?.();
          }}
          className={cn(
            "mt-3 rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            approved
              ? "border border-border bg-transparent text-foreground hover:bg-muted"
              : "bg-primary text-primary-foreground hover:bg-primary/90"
          )}
        >
          {approved ? "Approved, tap to undo" : "Approve as backup"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {approved
            ? `${backupName} can pick up walks when ${primaryName} is out.`
            : "No stand-ins until you approve one."}
        </p>
      </div>
    );
  }
);

export default BackupWalkerRow;
