"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { TickIcon } from "../lib/select-shared";

export interface EnvVarRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onCopy"> {
  name?: string;
  value?: string;
  /** Start masked. Default true. */
  masked?: boolean;
  onCopy?: (value: string) => void;
}

const MASK = "••••••••";

/** Environment variable row with masked value, reveal toggle and copy. */
export const EnvVarRow = React.forwardRef<HTMLDivElement, EnvVarRowProps>(function EnvVarRow(
  { className, name = "DATABASE_URL", value = "postgres://db:5432/goat", masked = true, onCopy, ...props }, ref
) {
  const [revealed, setRevealed] = React.useState(!masked);
  const [copied, setCopied] = React.useState(false);
  const copy = async () => {
    onCopy?.(value);
    try {
      await navigator.clipboard?.writeText(value);
    } catch {
      /* clipboard unavailable */
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  };
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 rounded-lg border border-border bg-card px-3.5 py-2.5", className)} {...props}>
      <span className="min-w-0 shrink-0 truncate font-mono text-[12px] font-medium text-foreground">{name}</span>
      <span className="min-w-0 flex-1 truncate font-mono text-[12px] text-muted-foreground">{revealed ? value : MASK}</span>
      <button
        type="button"
        aria-pressed={revealed}
        onClick={() => setRevealed((r) => !r)}
        className={cn("shrink-0 rounded px-2 py-1 text-xs font-medium text-muted-foreground hover:text-foreground", FOCUS_RING)}
      >
        {revealed ? "Hide" : "Reveal"}
      </button>
      <button type="button" onClick={copy} aria-label={`Copy ${name}`} className={cn("flex size-7 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:text-foreground", FOCUS_RING)}>
        {copied ? (
          <TickIcon size={12} className="text-success" />
        ) : (
          <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <rect x="9" y="9" width="11" height="11" rx="2" />
            <path d="M5 15V5a1 1 0 0 1 1-1h10" />
          </svg>
        )}
      </button>
    </div>
  );
});
