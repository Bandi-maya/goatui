"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** If your sitter is ill, a backup steps in. */
export interface SitterBackupCoverRowProps extends React.HTMLAttributes<HTMLDivElement> {
  promise?: string;
  backup?: string;
  backupNote?: string;
}

export const SitterBackupCoverRow = React.forwardRef<HTMLDivElement, SitterBackupCoverRowProps>(
  function SitterBackupCoverRow(
    {
      className,
      promise = "a vetted backup steps in within two hours",
      backup = "Nadia",
      backupNote = "three years with us, covers the north side, and keeps a spare lead in every size",
      ...props
    },
    ref
  ) {
    const [met, setMet] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Backup cover</p>
          <span className="rounded-full bg-success/10 px-2 py-0.5 text-xs font-medium text-success">
            never a missed walk
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          If your sitter is ever ill or stuck, {promise}. Your pet's routine carries on as normal.
        </p>
        <button
          type="button"
          aria-pressed={met}
          onClick={() => setMet((v) => !v)}
          className={cn(
            "mt-3 rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            met ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {met ? "Hide the backup" : "Meet the backup"}
        </button>
        {met && (
          <p className="mt-2 rounded-md bg-muted px-3 py-2 text-sm text-foreground">
            {backup}: {backupNote}.
          </p>
        )}
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {met
            ? "Your sitter hands over everything: routine, quirks and favourite sniffing spots."
            : "You always hear who is coming before they arrive."}
        </p>
      </div>
    );
  }
);

export default SitterBackupCoverRow;
