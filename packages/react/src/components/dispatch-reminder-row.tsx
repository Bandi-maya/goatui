"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ClockIcon } from "../lib/icons";

export interface DispatchOrder {
  id: string;
  label: string;
  shipBy: string;
  late?: boolean;
}

export interface DispatchReminderRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onDispatch"> {
  orders?: DispatchOrder[];
  onDispatch?: (id: DispatchOrder["id"]) => void;
}

const DEFAULT_ORDERS: DispatchOrder[] = [
  { id: "do-1", label: "#1048 - Indigo cushion", shipBy: "Ship by tomorrow", late: false },
  { id: "do-2", label: "#1045 - Rose cushion", shipBy: "Was due yesterday", late: true },
];

const DispatchReminderRow = React.forwardRef<HTMLDivElement, DispatchReminderRowProps>(
  ({ className, orders = DEFAULT_ORDERS, onDispatch, ...props }, ref) => {
    const [done, setDone] = React.useState<string[]>([]);
    const open = orders.filter((o) => !done.includes(o.id));
    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-serif text-lg text-foreground">Waiting to ship</h3>
          <span className="text-[11px] tabular-nums text-muted-foreground">{open.length} open</span>
        </div>
        {open.length === 0 ? (
          <p role="status" className="mt-2 text-xs text-muted-foreground">
            All caught up - nothing waiting to ship.
          </p>
        ) : (
          <ul className="mt-2 space-y-1.5">
            {open.map((o) => (
              <li key={o.id} className="flex items-center gap-2.5 rounded-md border border-border p-2.5">
                <ClockIcon
                  className={cn("h-3.5 w-3.5 shrink-0", o.late ? "text-destructive" : "text-warning")}
                  aria-hidden
                />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm text-foreground">{o.label}</span>
                  <span className={cn("block text-[11px]", o.late ? "font-medium text-destructive" : "text-muted-foreground")}>
                    {o.shipBy}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setDone([...done, o.id]);
                    onDispatch?.(o.id);
                  }}
                  className="shrink-0 rounded-md bg-primary px-2.5 py-1 text-[11px] font-medium text-primary-foreground transition-opacity hover:opacity-90"
                >
                  Mark shipped
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  }
);
DispatchReminderRow.displayName = "DispatchReminderRow";

export { DispatchReminderRow };
