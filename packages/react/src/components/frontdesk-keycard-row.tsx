"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface FrontdeskKeycardRowProps extends Base {
  /** Keycard text, as given. */
  keycard: string;
  /** Whether encoded. */
  encoded: boolean;
}

/** Keycard row. Says Encoded or Not encoded. */
export const FrontdeskKeycardRow = React.forwardRef<HTMLDivElement, FrontdeskKeycardRowProps>(({ keycard, encoded, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 text-xs text-muted-foreground">{label ?? "Keycard"}</p>
        <p className="m-0 break-words text-sm font-semibold text-foreground">{keycard}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", encoded ? "bg-success/15" : "bg-muted")}>{encoded ? "Encoded" : "Not encoded"}</span>
    </div>
  );
});
FrontdeskKeycardRow.displayName = "FrontdeskKeycardRow";
