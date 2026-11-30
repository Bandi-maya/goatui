"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ApplicationTypeRowProps extends Base {
  applicationType: string;
  route: "new" | "renewal" | "replacement";
}

/** Application type row. Says New, Renewal or Replacement. */
export const ApplicationTypeRow = React.forwardRef<HTMLDivElement, ApplicationTypeRowProps>(({ applicationType, route, className, label, ...props }, ref) => {
  const names = { new: "New", renewal: "Renewal", replacement: "Replacement" } as const;
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 text-xs text-muted-foreground">{label ?? "Application type"}</p>
        <p className="m-0 break-words text-sm font-semibold text-foreground">{applicationType}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", "bg-muted")}>{names[route]}</span>
    </div>
  );
});
ApplicationTypeRow.displayName = "ApplicationTypeRow";
