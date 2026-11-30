"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface InKindDonationRowProps extends Base {
  donor: string;
  /** What was given, for example "40 folding chairs". */
  item: string;
  /** Estimated value text. */
  value?: string;
  /** True once the goods arrived. */
  received: boolean;
}

/** In-kind donation row. Says Received or Promised. */
export const InKindDonationRow = React.forwardRef<HTMLDivElement, InKindDonationRowProps>(({ donor, item, value, received, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? item}</p>
        <p className="m-0 break-words text-xs tabular-nums text-muted-foreground">{donor}{value ? ` · ${value}` : ""}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", received ? "bg-success/15" : "bg-warning/20")}>{received ? "Received" : "Promised"}</span>
    </div>
  );
});
InKindDonationRow.displayName = "InKindDonationRow";
