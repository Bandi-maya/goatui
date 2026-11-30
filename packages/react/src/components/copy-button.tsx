"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CopyButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onClick" | "value" | "onCopy"> {
  /** Text written to the clipboard. */
  value: string;
  label?: React.ReactNode;
  copiedLabel?: React.ReactNode;
  onCopy?: (value: string) => void;
  resetMs?: number;
}

/** Copies a value and confirms in place. */
const CopyButton = React.forwardRef<HTMLButtonElement, CopyButtonProps>(
  ({ value, label = "Copy link", copiedLabel = "Copied", onCopy, resetMs = 1800, className, ...props }, ref) => {
    const [copied, setCopied] = React.useState(false);
    const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined);
    React.useEffect(() => () => clearTimeout(timer.current), []);
    return (
      <button
        ref={ref}
        type="button"
        onClick={() => {
          try {
            void navigator.clipboard?.writeText(value)?.catch(() => {});
          } catch {
            /* clipboard unavailable */
          }
          onCopy?.(value);
          setCopied(true);
          clearTimeout(timer.current);
          timer.current = setTimeout(() => setCopied(false), resetMs);
        }}
        className={cn(
          "inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border border-border bg-card px-4 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          copied && "border-primary text-primary",
          className
        )}
        {...props}
      >
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          {copied ? <path d="m3 8.5 3.2 3.2L13 4.8" /> : <path d="M6.5 9.5 9.5 6.5M7 4.5l1-1a2.5 2.5 0 0 1 3.5 3.5l-1 1M9 11.5l-1 1A2.5 2.5 0 0 1 4.5 9l1-1" />}
        </svg>
        <span aria-live="polite">{copied ? copiedLabel : label}</span>
      </button>
    );
  }
);
CopyButton.displayName = "CopyButton";

export { CopyButton };
