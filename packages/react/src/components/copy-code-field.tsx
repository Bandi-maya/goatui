"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CopyCodeFieldProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onCopy"> {
  /** The code or link shown and copied. */
  value: string;
  /** Accessible name of what is being copied, e.g. "Invite code". */
  label?: string;
  onCopy?: (value: string) => void;
  resetMs?: number;
}

/** A read-only field holding a code, with a copy button. The field selects its text on focus. */
const CopyCodeField = React.forwardRef<HTMLDivElement, CopyCodeFieldProps>(({ value, label = "Code", onCopy, resetMs = 1800, className, ...props }, ref) => {
  const [copied, setCopied] = React.useState(false);
  const t = React.useRef<ReturnType<typeof setTimeout>>(undefined);
  React.useEffect(() => () => clearTimeout(t.current), []);
  return (
    <div ref={ref} className={cn("flex w-full max-w-sm overflow-hidden rounded-xl border border-input bg-background", className)} {...props}>
      <input readOnly aria-label={label} value={value} onFocus={(e) => e.currentTarget.select()} className="h-11 min-w-0 flex-1 bg-transparent px-3 font-mono text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring" />
      <button
        type="button"
        onClick={() => {
          try {
            void navigator.clipboard?.writeText(value)?.catch(() => {});
          } catch {
            /* clipboard unavailable */
          }
          onCopy?.(value);
          setCopied(true);
          clearTimeout(t.current);
          t.current = setTimeout(() => setCopied(false), resetMs);
        }}
        className="min-h-11 border-l border-input px-4 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
      >
        <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
      </button>
    </div>
  );
});
CopyCodeField.displayName = "CopyCodeField";
export { CopyCodeField };
