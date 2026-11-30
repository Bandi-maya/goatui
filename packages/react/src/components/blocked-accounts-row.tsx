"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BlockedAccount {
  id: string;
  name: string;
  handle: string;
  mode: "blocked" | "muted";
}

export interface BlockedAccountsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onUnblock"> {
  accounts?: BlockedAccount[];
  emptyLabel?: string;
  onUnblock?: (id: BlockedAccount["id"]) => void;
}

const DEFAULT_ACCOUNTS: BlockedAccount[] = [
  { id: "ba-1", name: "Crypto Airdrop Daily", handle: "@airdrops4u", mode: "blocked" },
  { id: "ba-2", name: "Priya Memes", handle: "@priya.memez", mode: "muted" },
];

const BlockedAccountsRow = React.forwardRef<HTMLDivElement, BlockedAccountsRowProps>(
  (
    {
      className,
      accounts = DEFAULT_ACCOUNTS,
      emptyLabel = "Nothing here. Blocked and muted accounts will show up in this list.",
      onUnblock,
      ...props
    },
    ref
  ) => {
    const [removed, setRemoved] = React.useState<string[]>([]);
    const visible = accounts.filter((a) => !removed.includes(a.id));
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
        <h3 className="font-serif text-lg text-foreground">Blocked and muted</h3>
        {visible.length === 0 ? (
          <p className="mt-2 text-xs text-muted-foreground">{emptyLabel}</p>
        ) : (
          <ul className="mt-2 divide-y divide-dashed divide-border">
            {visible.map((a) => (
              <li key={a.id} className="flex items-center gap-3 py-2.5">
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm text-foreground">{a.name}</span>
                  <span className="block truncate text-[11px] text-muted-foreground">{a.handle}</span>
                </span>
                <span
                  className={cn(
                    "shrink-0 rounded-full px-1.5 py-0.5 text-[10px] font-medium",
                    a.mode === "blocked" ? "bg-destructive/10 text-destructive" : "bg-muted text-muted-foreground"
                  )}
                >
                  {a.mode === "blocked" ? "Blocked" : "Muted"}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setRemoved([...removed, a.id]);
                    onUnblock?.(a.id);
                  }}
                  className="shrink-0 rounded-md border border-border px-2 py-1 text-[11px] font-medium text-foreground transition-colors hover:bg-muted"
                >
                  {a.mode === "blocked" ? "Unblock" : "Unmute"}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  }
);
BlockedAccountsRow.displayName = "BlockedAccountsRow";

export { BlockedAccountsRow };
