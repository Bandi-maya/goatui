"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RotationPlan {
  player: string;
  plan: string;
}

/** Who starts, who rotates, and when. */
export interface SubsRotationRowProps extends React.HTMLAttributes<HTMLDivElement> {
  plans?: RotationPlan[];
  note?: string;
}

export const SubsRotationRow = React.forwardRef<HTMLDivElement, SubsRotationRowProps>(
  function SubsRotationRow(
    {
      className,
      plans = [
        { player: "Ollie", plan: "starts, off around 60 for fresh legs" },
        { player: "Rhys", plan: "bench, on at half-time on the left" },
        { player: "Marcus", plan: "last half hour up top" },
      ],
      note = "Everyone gets minutes; that's the club rule, not a favour.",
      ...props
    },
    ref
  ) {
    const [open, setOpen] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium text-foreground">Subs and rotation</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium tabular-nums text-muted-foreground">
            {plans.length} on the bench plan
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">{note}</p>
        <button
          type="button"
          aria-pressed={open}
          onClick={() => setOpen((v) => !v)}
          className={cn(
            "mt-3 rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            open ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {open ? "Hide the plan" : "See the rotation plan"}
        </button>
        {open && (
          <ul className="mt-2 space-y-1">
            {plans.map((p) => (
              <li key={p.player} className="flex items-center justify-between gap-2 text-xs">
                <span className="font-medium text-foreground">{p.player}</span>
                <span className="text-muted-foreground">{p.plan}</span>
              </li>
            ))}
          </ul>
        )}
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {open
            ? "The gaffer talks to anyone whose minutes have dipped; nobody finds out from a team sheet."
            : "Plans go up the night before so nobody travels as a surprise sub."}
        </p>
      </div>
    );
  }
);

export default SubsRotationRow;
