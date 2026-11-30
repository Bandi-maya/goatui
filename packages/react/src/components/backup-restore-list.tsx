"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { RefreshIcon } from "../lib/icons";

export interface BackupPoint {
  id: string;
  label: string;
  time: string;
  size: string;
  kind: "auto" | "manual";
}

export interface BackupRestoreListProps extends React.HTMLAttributes<HTMLDivElement> {
  backups?: BackupPoint[];
  title?: string;
  onRestore?: (id: BackupPoint["id"]) => void;
}

const DEFAULT_BACKUPS: BackupPoint[] = [
  { id: "b1", label: "Daily snapshot", time: "Today 04:00", size: "812 MB", kind: "auto" },
  { id: "b2", label: "Daily snapshot", time: "Yesterday 04:00", size: "809 MB", kind: "auto" },
  { id: "b3", label: "Before v2 migration", time: "24 Nov 18:30", size: "790 MB", kind: "manual" },
];

const BackupRestoreList = React.forwardRef<HTMLDivElement, BackupRestoreListProps>(
  ({ className, backups = DEFAULT_BACKUPS, title = "Backups", onRestore, ...props }, ref) => {
    const [confirmId, setConfirmId] = React.useState<string | null>(null);

    const click = (id: string) => {
      if (confirmId === id) {
        setConfirmId(null);
        onRestore?.(id);
      } else {
        setConfirmId(id);
      }
    };

    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <h3 className="mb-2 font-serif text-lg text-foreground">{title}</h3>
        <ul className="divide-y divide-dashed divide-border">
          {backups.map((b) => {
            const confirming = confirmId === b.id;
            return (
              <li key={b.id} className="flex min-h-11 items-center gap-2 py-2">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm text-foreground">{b.label}</p>
                  <p className="text-[11px] tabular-nums text-muted-foreground">
                    {b.time} · {b.size} · {b.kind === "auto" ? "Automatic" : "Manual"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => click(b.id)}
                  className={cn(
                    "flex min-h-11 items-center gap-1 rounded px-2 text-xs transition-colors duration-150",
                    confirming
                      ? "bg-destructive/10 text-destructive"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  <RefreshIcon className="h-3.5 w-3.5" />
                  {confirming ? "Confirm restore" : "Restore"}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }
);
BackupRestoreList.displayName = "BackupRestoreList";

export { BackupRestoreList };
