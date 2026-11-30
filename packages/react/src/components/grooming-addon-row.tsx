"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GroomingAddonRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onToggle" | "title"> {
  name?: string;
  detail?: string;
  price?: string;
  added?: boolean;
  defaultAdded?: boolean;
  onAddedChange?: (added: boolean) => void;
}

/** Grooming add-on row: optional extra service with price and add switch. */
export const GroomingAddonRow = React.forwardRef<HTMLDivElement, GroomingAddonRowProps>(function GroomingAddonRow(
  {
    className,
    name = "Nail trim and file",
    detail = "Adds 10 min",
    price = "₹300",
    added,
    defaultAdded = false,
    onAddedChange,
    ...props
  },
  ref
) {
  const isControlled = added !== undefined;
  const [internal, setInternal] = React.useState(defaultAdded);
  const on = isControlled ? added : internal;
  const toggle = () => {
    if (!isControlled) setInternal(!on);
    onAddedChange?.(!on);
  };
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{name}</p>
        <p className="break-words text-xs text-muted-foreground">{detail}</p>
      </div>
      <p className="shrink-0 text-sm font-semibold tabular-nums text-foreground">{price}</p>
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label={`Add ${name}`}
        onClick={toggle}
        className={cn(
          "relative h-6 w-11 shrink-0 rounded-full transition-colors duration-150 ease-out motion-reduce:transition-none",
          on ? "bg-primary" : "bg-muted",
          "after:absolute after:left-0.5 after:top-0.5 after:size-5 after:rounded-full after:bg-background after:shadow after:transition-transform after:duration-150 after:ease-out motion-reduce:after:transition-none",
          on && "after:translate-x-5"
        )}
      />
    </div>
  );
});
