"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface StorageSource { id: string; label: string; /** Free space text, for example 12 GB free. */ free?: string; offline?: boolean }

export interface StorageSourceChipsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  sources: readonly StorageSource[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
}

/** Where files are stored, as a row of chips. This phone, SD card, a cloud drive. The chosen chip is filled with a tick, free space is written inside, and an offline source is dashed, disabled and says Offline. */
const StorageSourceChips = React.forwardRef<HTMLDivElement, StorageSourceChipsProps>(({ sources, value, defaultValue, onValueChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultValue ?? sources.find((s) => !s.offline)?.id), cur = value ?? inner;
  return (
    <div ref={ref} role="radiogroup" aria-label="Storage location" className={cn("flex w-full max-w-md flex-wrap gap-2", className)} {...props}>
      {sources.map((s) => { const on = cur === s.id; return (
        <button key={s.id} type="button" role="radio" aria-checked={on} disabled={s.offline} onClick={() => { setInner(s.id); onValueChange?.(s.id); }} className={cn("flex min-h-12 flex-col items-start justify-center rounded-md border-2 px-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background", s.offline ? "border-dashed border-border text-muted-foreground" : on ? "border-foreground bg-foreground text-background" : "border-foreground text-foreground")}>
          <span className="flex items-center gap-1 text-sm font-semibold">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{s.label}</span>
          <span className="text-xs">{s.offline ? "Offline" : s.free}</span>
        </button>); })}
    </div>
  );
});
StorageSourceChips.displayName = "StorageSourceChips";

export { StorageSourceChips };
