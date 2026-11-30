"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ArchiveroomLedgerShelfRowProps extends Base {
  /** Ledger shelf text, as given. */
  ledgers: string;
  /** Whether shelved. */
  shelved: boolean;
}

/** Ledger shelf row. Says Shelved or Unshelved. */
export const ArchiveroomLedgerShelfRow = React.forwardRef<HTMLDivElement, ArchiveroomLedgerShelfRowProps>(({ ledgers, shelved, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 text-xs text-muted-foreground">{label ?? "Ledger shelf"}</p>
        <p className="m-0 break-words text-sm font-semibold text-foreground">{ledgers}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", shelved ? "bg-success/15" : "bg-muted")}>{shelved ? "Shelved" : "Unshelved"}</span>
    </div>
  );
});
ArchiveroomLedgerShelfRow.displayName = "ArchiveroomLedgerShelfRow";
