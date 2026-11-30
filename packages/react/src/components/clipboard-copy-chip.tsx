"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BentoTickIcon } from "./bento-shared";

export interface ClipboardCopyChipProps extends React.ComponentPropsWithoutRef<"div"> {
  text?: string;
  copyLabel?: string;
  copiedLabel?: string;
  onCopied?: (text: string) => void;
}

/** Tap to copy; confirms with a check. */
const ClipboardCopyChip = React.forwardRef<HTMLDivElement, ClipboardCopyChipProps>(
  ({ text = "npx goatui@latest add", copyLabel = "Copy", copiedLabel = "Copied", onCopied, className, ...props }, ref) => {
    const [copied, setCopied] = React.useState(false);
    const timer = React.useRef<number | null>(null);
    const copy = async () => {
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand("copy");
        } catch {
          /* clipboard unavailable; the chip still confirms intent */
        }
        document.body.removeChild(ta);
      }
      setCopied(true);
      onCopied?.(text);
      if (timer.current) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1600);
    };
    React.useEffect(
      () => () => {
        if (timer.current) window.clearTimeout(timer.current);
      },
      []
    );
    return (
      <div ref={ref} className={cn("flex w-full items-center justify-center rounded-md border border-border bg-card p-6 shadow-sm", className)} {...props}>
        <button
          type="button"
          onClick={copy}
          aria-live="polite"
          className={cn(
            "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
            copied ? "border-primary/40 bg-primary/10 text-primary" : "border-border bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          <code className="font-mono text-[11px]">{text}</code>
          <span aria-hidden className="flex items-center">
            {copied ? (
              <BentoTickIcon size={14} />
            ) : (
              <svg width="14" height="14" viewBox="0 0 14 14">
                <rect x="4.5" y="4.5" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <path d="M9.5 4.5v-1a1.5 1.5 0 0 0-1.5-1.5H4a1.5 1.5 0 0 0-1.5 1.5v4A1.5 1.5 0 0 0 4 11h1" fill="none" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            )}
          </span>
          <span>{copied ? copiedLabel : copyLabel}</span>
        </button>
      </div>
    );
  }
);
ClipboardCopyChip.displayName = "ClipboardCopyChip";

export { ClipboardCopyChip };
