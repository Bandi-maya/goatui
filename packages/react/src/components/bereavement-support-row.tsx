"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Support after the funeral: a helpline and a local group. */
export interface BereavementSupportRowProps extends React.HTMLAttributes<HTMLDivElement> {
  helpline?: string;
  helplineHours?: string;
  group?: string;
  groupMeets?: string;
}

export const BereavementSupportRow = React.forwardRef<HTMLDivElement, BereavementSupportRowProps>(
  function BereavementSupportRow(
    {
      className,
      helpline = "0808 808 1677",
      helplineHours = "every day, 9 AM - 9 PM",
      group = "Mill Road bereavement circle",
      groupMeets = "first Wednesday of the month, 2 PM",
      ...props
    },
    ref
  ) {
    const [saved, setSaved] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Support afterwards</p>
        <dl className="mt-2 space-y-1 text-xs">
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Listening helpline</dt>
            <dd className="tabular-nums text-foreground">{helpline}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Open</dt>
            <dd className="tabular-nums text-foreground">{helplineHours}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Local group</dt>
            <dd className="text-foreground">{group}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Meets</dt>
            <dd className="tabular-nums text-foreground">{groupMeets}</dd>
          </div>
        </dl>
        <button
          type="button"
          aria-pressed={saved}
          onClick={() => setSaved((v) => !v)}
          className={cn(
            "mt-3 rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            saved ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {saved ? "Saved to your papers" : "Save these details"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {saved
            ? "Saved. They will be with your other documents whenever you need them."
            : "Grief often arrives later. These doors stay open."}
        </p>
      </div>
    );
  }
);

export default BereavementSupportRow;
