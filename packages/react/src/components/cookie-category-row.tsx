"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { PvSwitch } from "./privacy-shared";

export interface CookieCategoryRowProps {
  name?: string;
  description?: string;
  /** Required categories render locked on. */
  required?: boolean;
  enabled?: boolean;
  defaultEnabled?: boolean;
  onChange?: (on: boolean) => void;
  className?: string;
}

const CookieCategoryRow = React.forwardRef<HTMLDivElement, CookieCategoryRowProps>(
  (
    {
      name = "Analytics cookies",
      description = "Help us understand which features get used, so we can improve them.",
      required = false,
      enabled,
      defaultEnabled = false,
      onChange,
      className,
    },
    ref,
  ) => (
    <div ref={ref} className={cn("flex items-start gap-3 rounded-lg border border-border px-4 py-3", className)}>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <p className="text-sm font-medium text-foreground">{name}</p>
          {required ? (
            <span className="rounded-full bg-muted px-1.5 py-0.5 text-[10px] font-semibold text-muted-foreground">Always on</span>
          ) : null}
        </div>
        <p className="mt-0.5 text-xs text-muted-foreground">{description}</p>
      </div>
      {required ? (
        <span aria-label={`${name} always on`} className="relative h-5 w-9 shrink-0 rounded-full bg-primary/50">
          <span className="absolute top-0.5 h-4 w-4 rounded-full bg-background shadow" style={{ left: "calc(100% - 18px)" }} />
        </span>
      ) : (
        <PvSwitch checked={enabled} defaultChecked={defaultEnabled} onChange={onChange} label={name} />
      )}
    </div>
  ),
);
CookieCategoryRow.displayName = "CookieCategoryRow";
export { CookieCategoryRow };
