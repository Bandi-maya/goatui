"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { OgCopy, OgEye, OgEyeOff, OgKey, OgX } from "./org-extras-shared";

export interface ApiKeyRowProps {
  name?: string;
  /** Full key; only the prefix and last 4 show when masked. */
  apiKey?: string;
  prefix?: string;
  lastUsed?: string;
  createdAt?: string;
  onCopy?: (key: string) => void;
  onRevoke?: () => void;
  className?: string;
}

const ApiKeyRow = React.forwardRef<HTMLDivElement, ApiKeyRowProps>(
  (
    {
      name = "CI deploy key",
      apiKey = "goat_sk_live_9f3k2m8xqp1z",
      prefix = "goat_sk_live_",
      lastUsed = "10 min ago",
      createdAt = "Mar 2026",
      onCopy,
      onRevoke,
      className,
    },
    ref,
  ) => {
    const [revealed, setRevealed] = React.useState(false);
    const [copied, setCopied] = React.useState(false);
    const tail = apiKey.slice(-4);
    const shown = revealed ? apiKey : `${prefix}${"\u2022".repeat(4)}${tail}`;

    const copy = async () => {
      onCopy?.(apiKey);
      try {
        if (typeof navigator !== "undefined" && navigator.clipboard) {
          await navigator.clipboard.writeText(apiKey);
        }
        setCopied(true);
        if (typeof window !== "undefined") window.setTimeout(() => setCopied(false), 2000);
      } catch {
        /* clipboard unavailable; onCopy still received the key */
      }
    };

    return (
      <div ref={ref} className={cn("flex items-center gap-3 rounded-lg border border-border bg-card px-3.5 py-2.5", className)}>
        <span className="shrink-0 text-muted-foreground"><OgKey /></span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-foreground">{name}</p>
          <p className="truncate font-mono text-[11px] text-muted-foreground" data-testid="api-key-value">{shown}</p>
          <p className="text-[10px] text-muted-foreground">Created {createdAt} - last used {lastUsed}</p>
        </div>
        <button
          type="button"
          aria-label={revealed ? "Hide key" : "Reveal key"}
          aria-pressed={revealed}
          onClick={() => setRevealed(!revealed)}
          className="shrink-0 rounded-md p-1.5 text-muted-foreground hover:bg-accent hover:text-foreground"
        >
          {revealed ? <OgEyeOff width={13} height={13} /> : <OgEye width={13} height={13} />}
        </button>
        <button
          type="button"
          aria-label={copied ? "Copied" : `Copy ${name}`}
          onClick={copy}
          className="shrink-0 rounded-md p-1.5 text-muted-foreground hover:bg-accent hover:text-foreground"
        >
          {copied ? <span className="text-[10px] font-semibold text-primary">OK</span> : <OgCopy width={13} height={13} />}
        </button>
        {onRevoke ? (
          <button
            type="button"
            aria-label={`Revoke ${name}`}
            onClick={onRevoke}
            className="shrink-0 rounded-md p-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
          >
            <OgX width={13} height={13} />
          </button>
        ) : null}
      </div>
    );
  },
);
ApiKeyRow.displayName = "ApiKeyRow";
export { ApiKeyRow };
