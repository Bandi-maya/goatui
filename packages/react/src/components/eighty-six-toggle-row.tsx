"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface EightySixToggleRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  item?: string;
  station?: string;
  eightySixed?: boolean;
  defaultEightySixed?: boolean;
  onEightySixedChange?: (v: boolean) => void;
}

/** 86 item toggle row: mark a menu item sold out for service. */
export const EightySixToggleRow = React.forwardRef<HTMLDivElement, EightySixToggleRowProps>(function EightySixToggleRow(
  { className, item = "Pan-seared trout", station = "Fish", eightySixed, defaultEightySixed = false, onEightySixedChange, ...props }, ref
) {
  const [internal, setInternal] = React.useState(defaultEightySixed);
  const controlled = eightySixed !== undefined;
  const off = controlled ? eightySixed : internal;
  const toggle = () => {
    if (!controlled) setInternal(!off);
    onEightySixedChange?.(!off);
  };
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className={cn("break-words text-sm", off ? "text-muted-foreground line-through" : "font-medium text-foreground")}>{item}</p>
        <p className="break-words text-xs text-muted-foreground">{station} station</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={off}
        aria-label={`86 ${item}`}
        onClick={toggle}
        className={cn(
          "relative h-6 w-11 shrink-0 rounded-full transition-colors duration-150 ease-out motion-reduce:transition-none",
          off ? "bg-destructive" : "bg-muted",
          FOCUS_RING
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 size-5 rounded-full bg-background transition-[left] duration-150 ease-out motion-reduce:transition-none",
            off ? "left-[22px]" : "left-0.5"
          )}
          aria-hidden="true"
        />
      </button>
      <span className={cn("w-10 shrink-0 text-right text-xs font-semibold", off ? "text-destructive" : "text-muted-foreground")}>
        {off ? "86'd" : "Live"}
      </span>
    </div>
  );
});
