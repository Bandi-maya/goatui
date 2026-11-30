"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface AttachmentIncludedRowProps extends Base {
  attachment: string;
  /** Extra price text. Leave out when included. */
  extraPrice?: string;
}

/** Attachment row. Says Included or shows the extra price. */
export const AttachmentIncludedRow = React.forwardRef<HTMLDivElement, AttachmentIncludedRowProps>(({ attachment, extraPrice, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <p className="m-0 w-0 min-w-0 flex-1 break-words text-sm font-semibold text-foreground">{label ?? attachment}</p>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", extraPrice ? "bg-muted" : "bg-success/15")}>{extraPrice ? `Extra ${extraPrice}` : "Included"}</span>
    </div>
  );
});
AttachmentIncludedRow.displayName = "AttachmentIncludedRow";
