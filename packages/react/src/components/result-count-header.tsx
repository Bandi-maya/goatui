"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { XIcon } from "../lib/icons";

export interface ResultCountHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  count?: number;
  query?: string;
  sortLabel?: string;
  durationMs?: number;
  onClearQuery?: () => void;
}

const ResultCountHeader = React.forwardRef<HTMLDivElement, ResultCountHeaderProps>(
  (
    {
      className,
      count = 24,
      query = "linen shirts",
      sortLabel = "Newest first",
      durationMs = 180,
      onClearQuery,
      ...props
    },
    ref
  ) => (
    <div
      ref={ref}
      className={cn(
        "flex w-full max-w-full flex-wrap items-center gap-x-2 gap-y-1 rounded-md border border-border bg-card px-3 py-2",
        "shadow-[0_1px_2px_rgba(16,24,40,0.04)]",
        className
      )}
      {...props}
    >
      <p className="min-w-0 flex-1 text-sm text-muted-foreground">
        <span className="font-semibold tabular-nums text-foreground">{count.toLocaleString("en-IN")}</span>{" "}
        result{count === 1 ? "" : "s"} for{" "}
        <span className="font-medium text-foreground">&ldquo;{query}&rdquo;</span>
        <span className="hidden sm:inline"> · {sortLabel}</span>
      </p>
      <span className="text-[11px] tabular-nums text-muted-foreground">{durationMs} ms</span>
      <button
        type="button"
        onClick={onClearQuery}
        className="inline-flex shrink-0 items-center gap-1 rounded-md border border-border px-2 py-1 text-[11px] font-medium text-foreground transition-colors hover:bg-muted"
      >
        <XIcon className="h-3 w-3" aria-hidden />
        Clear
      </button>
    </div>
  )
);
ResultCountHeader.displayName = "ResultCountHeader";

export { ResultCountHeader };
