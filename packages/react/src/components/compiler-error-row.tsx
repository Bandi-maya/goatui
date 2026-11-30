"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface CompilerErrorRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  severity?: "error" | "warning";
  file?: string;
  line?: number;
  message?: string;
  hint?: string;
  onExplain?: () => void;
}

/** Compiler error row: file and line, friendly message, hint and explain action. */
export const CompilerErrorRow = React.forwardRef<HTMLDivElement, CompilerErrorRowProps>(function CompilerErrorRow(
  {
    className,
    severity = "error",
    file = "badges.ts",
    line = 14,
    message = "Property 'earned' does not exist on type 'Badge'.",
    hint = "Did you mean 'unlocked'? The field was renamed in step 2.",
    onExplain,
    ...props
  },
  ref
) {
  const error = severity === "error";
  return (
    <div ref={ref} className={cn("w-full rounded-lg border p-3", error ? "border-destructive/40 bg-destructive/5" : "border-warning/40 bg-warning/5", className)} {...props}>
      <div className="flex items-start gap-2.5">
        <svg viewBox="0 0 24 24" className={cn("mt-0.5 size-4 shrink-0", error ? "fill-destructive" : "fill-warning")} aria-hidden="true">
          {error
            ? <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm-1 5h2v7h-2V7zm0 9h2v2h-2v-2z" />
            : <path d="M12 2L1 21h22L12 2zm0 6l7 12H5l7-12zm-1 4v4h2v-4h-2zm0 5v2h2v-2h-2z" />}
        </svg>
        <div className="min-w-0 flex-1">
          <p className="break-words font-mono text-xs text-muted-foreground">
            {file}:<span className="tabular-nums">{line}</span>
            <span className={cn("ml-2 font-sans font-semibold", error ? "text-destructive" : "text-warning")}>{error ? "error" : "warning"}</span>
          </p>
          <p className="mt-0.5 break-words font-mono text-xs text-foreground">{message}</p>
          <p className="mt-1 break-words text-xs leading-relaxed text-muted-foreground">{hint}</p>
        </div>
        <button
          type="button"
          onClick={onExplain}
          className={cn("shrink-0 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary hover:bg-primary/15", FOCUS_RING)}
        >
          Explain
        </button>
      </div>
    </div>
  );
});
