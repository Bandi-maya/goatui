"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FlagIcon } from "../lib/icons";

/** Flag an item as fragile and attach the handling note the movers should see. */
export interface FragileItemFlagRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onFlag"> {
  item?: string;
  boxLabel?: string;
  note?: string;
  defaultFlagged?: boolean;
  onFlag?: (flagged: boolean) => void;
}

export const FragileItemFlagRow = React.forwardRef<HTMLDivElement, FragileItemFlagRowProps>(
  function FragileItemFlagRow(
    {
      className,
      item = "Amma's brass lamp",
      boxLabel = "Kitchen box 3",
      note = "Wrap twice, carry in the car, not the truck",
      defaultFlagged = true,
      onFlag,
      ...props
    },
    ref
  ) {
    const [flagged, setFlagged] = React.useState(defaultFlagged);

    return (
      <div
        ref={ref}
        className={cn(
          "flex items-center gap-3 rounded-md border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          flagged ? "border-warning/50" : "border-border",
          className
        )}
        {...props}
      >
        <button
          type="button"
          aria-pressed={flagged}
          aria-label={`Flag ${item} as fragile`}
          onClick={() => {
            const next = !flagged;
            setFlagged(next);
            onFlag?.(next);
          }}
          className={cn(
            "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors",
            flagged ? "bg-warning/10 text-warning" : "bg-border text-muted-foreground"
          )}
        >
          <FlagIcon className="h-4 w-4" />
        </button>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-foreground">{item}</p>
          <p className="mt-0.5 truncate text-xs text-muted-foreground">
            {flagged ? note : `Packed in ${boxLabel}. Flag if this needs careful handling.`}
          </p>
        </div>
        {flagged ? (
          <span className="shrink-0 rounded-full bg-warning/10 px-2 py-0.5 text-xs font-medium text-warning">
            Fragile
          </span>
        ) : null}
      </div>
    );
  }
);

export default FragileItemFlagRow;
