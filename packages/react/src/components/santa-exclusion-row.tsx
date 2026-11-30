"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { XIcon } from "../lib/icons";

export interface Exclusion {
  id: string;
  pair: string;
}

/** Secret santa do-not-pair rules, so partners never draw each other. */
export interface SantaExclusionRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onRemove"> {
  exclusions?: Exclusion[];
  onRemove?: (id: string) => void;
}

export const SantaExclusionRow = React.forwardRef<HTMLDivElement, SantaExclusionRowProps>(
  function SantaExclusionRow(
    {
      className,
      exclusions = [
        { id: "x1", pair: "Meera and Arjun" },
        { id: "x2", pair: "Amma and Appa" },
      ],
      onRemove,
      ...props
    },
    ref
  ) {
    const [list, setList] = React.useState(exclusions);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="font-serif text-lg text-foreground">Never pair these two</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {list.map((x) => (
            <span
              key={x.id}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-transparent py-1 pl-3 pr-1.5 text-xs text-foreground"
            >
              {x.pair}
              <button
                type="button"
                aria-label={`Remove exclusion ${x.pair}`}
                onClick={() => {
                  setList(list.filter((e) => e.id !== x.id));
                  onRemove?.(x.id);
                }}
                className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-border text-muted-foreground hover:text-foreground"
              >
                <XIcon className="h-2.5 w-2.5" />
              </button>
            </span>
          ))}
          {list.length === 0 ? (
            <p className="text-xs text-muted-foreground">No exclusions; anyone can draw anyone.</p>
          ) : null}
        </div>
        <p className="mt-3 border-t border-dashed border-border pt-2 text-xs text-muted-foreground tabular-nums">
          {list.length} exclusion{list.length === 1 ? "" : "s"} active. The draw re-runs until every rule holds.
        </p>
      </div>
    );
  }
);

export default SantaExclusionRow;
