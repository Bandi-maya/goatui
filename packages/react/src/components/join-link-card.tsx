"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { TickIcon } from "../lib/select-shared";

export interface JoinLinkCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onCopy" | "title"> {
  title?: string;
  /** Preformatted start, e.g. "Today, 14:00". */
  startsAt?: string;
  url?: string;
  provider?: string;
  onCopy?: (url: string) => void;
  onJoin?: () => void;
}

/** Join link card: provider, start time, copy link and join. */
export const JoinLinkCard = React.forwardRef<HTMLDivElement, JoinLinkCardProps>(function JoinLinkCard(
  { className, title = "Weekly sync", startsAt = "Today, 14:00", url = "https://meet.example.com/abc-defg", provider = "Meet", onCopy, onJoin, ...props }, ref
) {
  const [copied, setCopied] = React.useState(false);
  const copy = () => {
    onCopy?.(url);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  };
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <div className="flex items-center justify-between gap-2">
        <p className="min-w-0 break-words text-sm font-semibold text-foreground">{title}</p>
        <span className="shrink-0 rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground">{provider}</span>
      </div>
      <p className="mt-0.5 text-xs tabular-nums text-muted-foreground">{startsAt}</p>
      <div className="mt-3 flex items-center gap-1 rounded-lg border border-border bg-muted/40 px-2.5 py-2">
        <span className="min-w-0 flex-1 break-all font-mono text-[12px] text-foreground">{url}</span>
        <button type="button" onClick={copy} aria-label={`Copy join link for ${title}`} className={cn("flex size-7 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:text-foreground", FOCUS_RING)}>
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
      {onJoin && (
        <button type="button" onClick={onJoin} className={cn("mt-3 w-full rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:bg-primary/90", FOCUS_RING)}>
          Join now
        </button>
      )}
    </div>
  );
});
