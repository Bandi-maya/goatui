"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { InitialsAvatar, TickIcon } from "../lib/select-shared";

export interface CommitRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onCopy"> {
  hash?: string;
  message?: string;
  author?: string;
  timeAgo?: string;
  onCopy?: (hash: string) => void;
}

/** Git commit row with avatar, message and copy-hash button. */
export const CommitRow = React.forwardRef<HTMLDivElement, CommitRowProps>(function CommitRow(
  { className, hash = "3f9a1c7d2e8b", message = "fix: debounce search input", author = "Bandi Maya", timeAgo = "1h ago", onCopy, ...props }, ref
) {
  const [copied, setCopied] = React.useState(false);
  const short = hash.slice(0, 7);
  const copy = async () => {
    onCopy?.(hash);
    try {
      await navigator.clipboard?.writeText(hash);
    } catch {
      /* clipboard unavailable */
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  };
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 rounded-lg px-2 py-2", className)} {...props}>
      <InitialsAvatar name={author} size={24} />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-foreground">{message}</p>
        <p className="text-xs text-muted-foreground">
          {author} · {timeAgo}
        </p>
      </div>
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy commit hash ${short}`}
        className={cn("flex shrink-0 items-center gap-1.5 rounded-md border border-border px-2 py-1 font-mono text-[11px] text-muted-foreground hover:text-foreground", FOCUS_RING)}
      >
        {copied ? <TickIcon size={10} className="text-success" /> : null}
        {copied ? "Copied" : short}
      </button>
    </div>
  );
});
