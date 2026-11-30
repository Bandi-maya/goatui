"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { TickIcon } from "../lib/select-shared";

export interface ProgramDay {
  /** Day label, e.g. "Mon". */
  label: string;
  /** Session name, e.g. "Push". */
  session?: string;
  done?: boolean;
  /** Today's session. */
  current?: boolean;
}

export interface ProgramWeekOverviewProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSelect"> {
  /** e.g. "Week 3". */
  title?: string;
  days?: ProgramDay[];
  onSelectDay?: (day: ProgramDay) => void;
}

/** Program week overview: the week's sessions with done / today / rest states. */
export const ProgramWeekOverview = React.forwardRef<HTMLDivElement, ProgramWeekOverviewProps>(function ProgramWeekOverview(
  { className, title, days = [], onSelectDay, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      {title && <p className="text-sm font-semibold text-foreground">{title}</p>}
      <ol className={cn("grid grid-cols-7 gap-1.5", title && "mt-2.5")}>
        {days.map((d) => {
          const body = (
            <>
              <span className={cn("text-[10px] font-medium", d.current ? "text-primary" : "text-muted-foreground")}>{d.label}</span>
              <span
                aria-hidden="true"
                className={cn(
                  "flex size-7 items-center justify-center rounded-full border text-[10px] font-semibold",
                  d.done ? "border-success bg-success text-success-foreground" : d.current ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground"
                )}
              >
                {d.done ? <TickIcon size={11} /> : d.session ? d.session.slice(0, 1) : "·"}
              </span>
              <span className={cn("w-full truncate text-center text-[10px]", d.session ? "text-foreground" : "text-muted-foreground")}>{d.session ?? "Rest"}</span>
            </>
          );
          return (
            <li key={d.label} aria-current={d.current ? "date" : undefined}>
              {onSelectDay ? (
                <button type="button" onClick={() => onSelectDay(d)} className={cn("flex w-full flex-col items-center gap-1 rounded-lg p-1 transition-colors hover:bg-muted motion-reduce:transition-none", FOCUS_RING)}>
                  {body}
                </button>
              ) : (
                <div className="flex w-full flex-col items-center gap-1 p-1">{body}</div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
});
