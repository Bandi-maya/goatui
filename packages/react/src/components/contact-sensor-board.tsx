"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon, RefreshIcon } from "../lib/icons";

export interface ContactOpening {
  name: string;
  state: "open" | "closed";
}

const DEFAULT_OPENINGS: ContactOpening[] = [
  { name: "Front door", state: "closed" },
  { name: "Balcony door", state: "open" },
  { name: "Kitchen window", state: "closed" },
  { name: "Bedroom window", state: "closed" },
  { name: "Pooja room window", state: "closed" },
  { name: "Terrace door", state: "closed" },
];

/** Every door and window at a glance, with a recheck that pings the sensors. */
export interface ContactSensorBoardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onRecheck"> {
  openings?: ContactOpening[];
  onRecheck?: () => void;
}

export const ContactSensorBoard = React.forwardRef<HTMLDivElement, ContactSensorBoardProps>(
  function ContactSensorBoard(
    { className, openings = DEFAULT_OPENINGS, onRecheck, ...props },
    ref
  ) {
    const [checked, setChecked] = React.useState(false);
    const openCount = openings.filter((o) => o.state === "open").length;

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
          <p className="text-sm font-medium text-foreground">Doors and windows</p>
          <span
            role="status"
            className={cn(
              "rounded-full px-2 py-0.5 text-xs font-medium",
              openCount > 0 ? "bg-warning/10 text-warning" : "bg-success/10 text-success"
            )}
          >
            {openCount > 0 ? `${openCount} open` : "All closed"}
          </span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-1.5 sm:grid-cols-3">
          {openings.map((opening) => {
            const open = opening.state === "open";
            return (
              <div
                key={opening.name}
                className={cn(
                  "rounded-md border p-2",
                  open ? "border-warning/50 bg-warning/10" : "border-border bg-background"
                )}
              >
                <p className="truncate text-xs font-medium text-foreground">{opening.name}</p>
                <p
                  className={cn(
                    "mt-0.5 text-[10px] font-medium",
                    open ? "text-warning" : "text-muted-foreground"
                  )}
                >
                  {open ? "Open" : "Closed"}
                </p>
              </div>
            );
          })}
        </div>
        <button
          type="button"
          disabled={checked}
          onClick={() => {
            setChecked(true);
            onRecheck?.();
          }}
          className="mt-3 inline-flex items-center gap-1.5 rounded-md border border-border bg-transparent px-3 py-1.5 text-xs font-medium text-foreground disabled:opacity-60"
        >
          {checked ? (
            <>
              <CheckIcon className="h-3 w-3 text-success" /> All sensors answered
            </>
          ) : (
            <>
              <RefreshIcon className="h-3 w-3" /> Recheck sensors
            </>
          )}
        </button>
      </div>
    );
  }
);

export default ContactSensorBoard;
