"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { GlassSurface, glassFocus } from "./glass-surface";

export interface GlassCopyFieldProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onCopy"> {
  /** The text to show and copy. */
  value: string;
  onCopied?: (value: string) => void;
}

/** Read-only value with a copy button, on a glass lens. Good for install commands and keys. */
export function GlassCopyField({ value, onCopied, className, ...props }: GlassCopyFieldProps) {
  const [copied, setCopied] = React.useState(false);
  const t = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  React.useEffect(() => () => { if (t.current) clearTimeout(t.current); }, []);
  const copy = async () => {
    try { await navigator.clipboard.writeText(value); } catch { /* clipboard unavailable */ }
    onCopied?.(value);
    setCopied(true);
    if (t.current) clearTimeout(t.current);
    t.current = setTimeout(() => setCopied(false), 1600);
  };
  return (
    <GlassSurface radius={13} className={cn("w-full", className)} {...props}>
      <div className="flex items-center gap-2 py-1 pl-4 pr-1.5">
        <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap text-sm">{value}</code>
        <button type="button" onClick={copy} aria-live="polite" className={cn("min-h-11 rounded-full border border-white/25 bg-white/10 px-4 text-xs font-medium", glassFocus)}>
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
    </GlassSurface>
  );
}
