"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { GlassSurface, glassFocus } from "./glass-surface";

export interface GlassCodeBlockProps extends React.HTMLAttributes<HTMLDivElement> {
  code: string;
  /** File name shown in the header. */
  filename?: string;
  /** Called after the code is copied. */
  onCopied?: (code: string) => void;
}

/** Code block on a glass lens with a copy button. Copy state is announced politely. */
export function GlassCodeBlock({ code, filename, onCopied, className, ...props }: GlassCodeBlockProps) {
  const [copied, setCopied] = React.useState(false);
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  React.useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  const copy = async () => {
    try { await navigator.clipboard.writeText(code); } catch { /* clipboard unavailable */ }
    onCopied?.(code);
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1600);
  };
  return (
    <GlassSurface radius={18} className={cn("p-1.5", className)} {...props}>
      <div className="flex items-center justify-between gap-3 px-3 py-1">
        <span className="truncate text-xs text-white/70">{filename}</span>
        <button type="button" onClick={copy} aria-live="polite" className={cn("inline-flex min-h-11 items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 text-xs", glassFocus)}>
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="m-0 overflow-x-auto px-3 pb-3 text-[13px] leading-relaxed"><code>{code}</code></pre>
    </GlassSurface>
  );
}
