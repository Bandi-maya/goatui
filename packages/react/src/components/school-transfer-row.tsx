"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** School records transfer for a kid during a move, step by step. */
export interface SchoolTransferRowProps extends React.HTMLAttributes<HTMLDivElement> {
  childName?: string;
  fromSchool?: string;
  toSchool?: string;
  stage?: "requested" | "issued" | "admitted";
}

const STAGES = ["TC requested", "TC issued", "Admitted"] as const;

export const SchoolTransferRow = React.forwardRef<HTMLDivElement, SchoolTransferRowProps>(
  function SchoolTransferRow(
    {
      className,
      childName = "Aarav, class 3",
      fromSchool = "Sample Public School, Hyderabad",
      toSchool = "Sample Valley School, Bengaluru",
      stage = "issued",
      ...props
    },
    ref
  ) {
    const activeIdx = STAGES.findIndex((s) => s.toLowerCase().includes(stage === "requested" ? "requested" : stage === "issued" ? "issued" : "admitted"));

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="truncate text-sm font-medium text-foreground">School transfer, {childName}</p>
        <p className="mt-0.5 truncate text-xs text-muted-foreground">
          {fromSchool} to {toSchool}
        </p>
        <ol className="mt-3 flex items-center gap-1">
          {STAGES.map((s, i) => (
            <li key={s} className="flex flex-1 flex-col gap-1">
              <span
                className={cn(
                  "h-1.5 rounded-full",
                  i <= activeIdx ? "bg-primary" : "bg-border"
                )}
                aria-hidden="true"
              />
              <span
                className={cn(
                  "text-[10px]",
                  i <= activeIdx ? "text-foreground" : "text-muted-foreground",
                  i === activeIdx && "font-medium"
                )}
                aria-current={i === activeIdx ? "step" : undefined}
              >
                {s}
              </span>
            </li>
          ))}
        </ol>
        <p className="mt-2 border-t border-dashed border-border pt-2 text-xs text-muted-foreground">
          Carry the original transfer certificate; the new school verifies it directly.
        </p>
      </div>
    );
  }
);

export default SchoolTransferRow;
