"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface UsageLicenceTermsRowProps extends Base {
  /** Licence name, for example "Personal use". */
  licence: string;
  /** Plain-language terms. */
  terms: string;
  /** True when commercial use is allowed. */
  commercial: boolean;
}

/** Usage licence terms row. Says Commercial use allowed or Personal use only. */
export const UsageLicenceTermsRow = React.forwardRef<HTMLDivElement, UsageLicenceTermsRowProps>(({ licence, terms, commercial, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border w-full max-w-lg rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="flex items-center gap-3">
        <p className="m-0 w-0 min-w-0 flex-1 break-words text-sm font-semibold text-foreground">{label ?? licence}</p>
        <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", commercial ? "bg-success/15" : "bg-muted")}>{commercial ? "Commercial use allowed" : "Personal use only"}</span>
      </div>
      <p className="m-0 mt-0.5 break-words text-xs text-muted-foreground">{terms}</p>
    </div>
  );
});
UsageLicenceTermsRow.displayName = "UsageLicenceTermsRow";
