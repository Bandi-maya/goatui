"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface ItemTransferRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  item?: string;
  fromSeat?: number;
  toSeat?: number;
  seats?: number[];
  onTransfer?: (toSeat: number) => void;
}

/** Item transfer row: move a dish to a different seat before billing. */
export const ItemTransferRow = React.forwardRef<HTMLDivElement, ItemTransferRowProps>(function ItemTransferRow(
  { className, item = "Truffle fries", fromSeat = 2, toSeat, seats = [1, 2, 3, 4], onTransfer, ...props }, ref
) {
  const [target, setTarget] = React.useState<number | undefined>(toSeat);
  const choose = (s: number) => {
    if (s === (target ?? fromSeat)) return;
    setTarget(s);
    onTransfer?.(s);
  };
  const current = target ?? fromSeat;
  return (
    <div ref={ref} className={cn("flex w-full flex-wrap items-center gap-2 border-b border-border py-2 last:border-0", className)} {...props}>
      <p className="min-w-0 flex-1 break-words text-sm font-medium text-foreground">{item}</p>
      <div className="flex shrink-0 items-center gap-1" role="radiogroup" aria-label={`Seat for ${item}`}>
        {seats.map((s) => (
          <button
            key={s}
            type="button"
            role="radio"
            aria-checked={s === current}
            onClick={() => choose(s)}
            className={cn(
              "size-7 rounded-md text-xs font-semibold tabular-nums transition-colors duration-150 ease-out motion-reduce:transition-none",
              s === current ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground",
              FOCUS_RING
            )}
          >
            {s}
          </button>
        ))}
      </div>
      {target !== undefined && target !== fromSeat && (
        <p className="w-full break-words text-xs text-muted-foreground">Moved from seat {fromSeat} to seat {target}</p>
      )}
    </div>
  );
});
