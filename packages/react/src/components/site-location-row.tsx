"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface SiteLocationRowProps extends Base {
  /** Site address text. */
  address: string;
  /** Ward text. */
  ward?: string;
}

/** Site location row. */
export const SiteLocationRow = React.forwardRef<HTMLDivElement, SiteLocationRowProps>(({ address, ward, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border w-full max-w-lg rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <p className="m-0 text-xs text-muted-foreground">{label ?? "Site"}</p>
      <p className="m-0 break-words text-sm font-semibold text-foreground">{address}</p>
      {ward && <p className="m-0 text-xs text-muted-foreground">{ward}</p>}
    </div>
  );
});
SiteLocationRow.displayName = "SiteLocationRow";
