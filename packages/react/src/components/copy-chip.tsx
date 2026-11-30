"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface CopyChipProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onClick" | "value"> {
  /** Text copied to the clipboard. Also shown unless children are given. */
  value: string;
  /** Label shown after a successful copy. */
  copiedLabel?: string;
  /** How long the copied label stays, in ms. */
  resetAfter?: number;
  onCopied?: (value: string) => void;
}

/** Chip that copies its value on click and confirms with a short label. */
const CopyChip = React.forwardRef<HTMLButtonElement, CopyChipProps>(
  ({ value, copiedLabel = "Copied", resetAfter = 1500, onCopied, className, children, ...props }, ref) => {
    const [copied, setCopied] = React.useState(false);
    const t = React.useRef<ReturnType<typeof setTimeout> | null>(null);
    React.useEffect(() => () => { if (t.current) clearTimeout(t.current); }, []);
    return (
      <button
        ref={ref}
        type="button"
        className={cn(
          "inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1 font-mono text-xs text-secondary-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          className
        )}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(value);
          } catch {
            return;
          }
          setCopied(true);
          onCopied?.(value);
          if (t.current) clearTimeout(t.current);
          t.current = setTimeout(() => setCopied(false), resetAfter);
        }}
        {...props}
      >
        <span>{children ?? value}</span>
        <span aria-live="polite" data-copy-state className="text-primary">{copied ? copiedLabel : ""}</span>
      </button>
    );
  }
);
CopyChip.displayName = "CopyChip";
export { CopyChip };
