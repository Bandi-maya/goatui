"use client";

import * as React from "react";
import { useCopy } from "./theme-kit";
import { cn } from "./utils";

/** Small Copy button that shows Copied for a moment. */
export function CopyButton({ text, label = "Copy", className }: { text: string; label?: string; className?: string }) {
  const { copied, copy } = useCopy();
  const done = copied === text;
  return (
    <button type="button" aria-label={done ? "Copied" : label} onClick={() => copy(text)} className={cn("inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg px-3 text-xs font-medium text-muted-foreground transition-[transform,background-color] hover:bg-muted hover:text-foreground active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", className)}>
      {done ? "Copied" : label}
    </button>
  );
}
