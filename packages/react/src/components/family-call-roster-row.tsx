"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ArrowRightIcon } from "../lib/icons";

function initials(name: string): string {
  return name
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

const DEFAULT_MEMBERS = ["Ravi", "Suma", "Kiran", "Anitha"];

/** Weekly call rotation: whose turn it is to phone, and who is next in line. */
export interface FamilyCallRosterRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onRotate"> {
  personName?: string;
  members?: string[];
  onRotate?: (nextUp: string) => void;
}

export const FamilyCallRosterRow = React.forwardRef<HTMLDivElement, FamilyCallRosterRowProps>(
  function FamilyCallRosterRow(
    {
      className,
      personName = "Amma",
      members = DEFAULT_MEMBERS,
      onRotate,
      ...props
    },
    ref
  ) {
    const [order, setOrder] = React.useState<string[]>(members);
    const current = order[0];

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="truncate text-sm font-medium text-foreground">
          Who calls {personName} this week
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {order.map((member, i) => (
            <React.Fragment key={member}>
              {i > 0 ? (
                <ArrowRightIcon className="h-3 w-3 shrink-0 text-muted-foreground" />
              ) : null}
              <span
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-2 py-1 text-xs",
                  i === 0
                    ? "border-primary/60 bg-primary/10 font-medium text-primary"
                    : "border-border text-muted-foreground"
                )}
              >
                <span
                  className={cn(
                    "flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-semibold",
                    i === 0 ? "bg-primary text-primary-foreground" : "bg-border text-muted-foreground"
                  )}
                >
                  {initials(member)}
                </span>
                {member}
                {i === 0 ? <span className="text-[10px]">· this week</span> : null}
              </span>
            </React.Fragment>
          ))}
        </div>
        <button
          type="button"
          onClick={() => {
            const next = [...order.slice(1), order[0]];
            setOrder(next);
            onRotate?.(next[0]);
          }}
          className="mt-3 rounded-md border border-border px-3 py-1.5 text-xs font-medium text-foreground"
        >
          {current} called, move to next
        </button>
      </div>
    );
  }
);

export default FamilyCallRosterRow;
