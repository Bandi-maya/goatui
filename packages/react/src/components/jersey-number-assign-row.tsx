"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { MinusIcon, PlusIcon } from "../lib/icons";

/** Squad number assignment; step through the numbers still free. */
export interface JerseyNumberAssignRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onAssign"> {
  player?: string;
  position?: string;
  takenNumbers?: number[];
  initialNumber?: number;
  onAssign?: (num: number) => void;
}

export const JerseyNumberAssignRow = React.forwardRef<HTMLDivElement, JerseyNumberAssignRowProps>(
  function JerseyNumberAssignRow(
    {
      className,
      player = "Vihaan R.",
      position = "Midfield",
      takenNumbers = [1, 4, 5, 7, 9, 10, 11],
      initialNumber = 8,
      onAssign,
      ...props
    },
    ref
  ) {
    const [num, setNum] = React.useState(initialNumber);
    const [assigned, setAssigned] = React.useState(false);
    const step = (dir: 1 | -1) => {
      let next = num;
      for (let i = 0; i < 30; i += 1) {
        next = ((next - 1 + dir + 30) % 30) + 1;
        if (!takenNumbers.includes(next)) break;
      }
      setNum(next);
    };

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
          <p className="text-sm font-medium text-foreground">Squad number</p>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-xs font-medium",
              assigned ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"
            )}
          >
            {assigned ? "Assigned" : "Choosing"}
          </span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          {player}, {position}
        </p>
        <div className="mt-2 flex items-center justify-center gap-3">
          <button
            type="button"
            aria-label="Lower free number"
            disabled={assigned}
            onClick={() => step(-1)}
            className="rounded-md border border-border bg-card p-1.5 text-foreground transition-colors hover:bg-muted active:scale-[0.97] disabled:opacity-40 motion-reduce:transition-none"
          >
            <MinusIcon className="h-3.5 w-3.5" aria-hidden />
          </button>
          <span className="min-w-14 rounded-md bg-primary px-3 py-2 text-center text-2xl font-semibold tabular-nums text-primary-foreground">
            {num}
          </span>
          <button
            type="button"
            aria-label="Higher free number"
            disabled={assigned}
            onClick={() => step(1)}
            className="rounded-md border border-border bg-card p-1.5 text-foreground transition-colors hover:bg-muted active:scale-[0.97] disabled:opacity-40 motion-reduce:transition-none"
          >
            <PlusIcon className="h-3.5 w-3.5" aria-hidden />
          </button>
        </div>
        {!assigned && (
          <button
            type="button"
            onClick={() => {
              setAssigned(true);
              onAssign?.(num);
            }}
            className="mt-3 w-full rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none"
          >
            Assign number {num}
          </button>
        )}
        <p role="status" aria-live="polite" className="mt-2 text-center text-xs text-muted-foreground">
          {assigned
            ? `Number ${num} is ${player}'s for the season.`
            : `Taken: ${takenNumbers.join(", ")}. The steppers skip those.`}
        </p>
      </div>
    );
  }
);

export default JerseyNumberAssignRow;
