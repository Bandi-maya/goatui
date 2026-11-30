"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface PrintSizeFinishOptionRowProps extends Base {
  /** Size text, for example "8 x 10 in". */
  size: string;
  /** Finish text, for example "Matte". */
  finish: string;
  /** Price text. */
  price: string;
  selected: boolean;
  onSelect?: () => void;
}

/** Print size and finish option row. The button says Choose or Chosen. */
export const PrintSizeFinishOptionRow = React.forwardRef<HTMLDivElement, PrintSizeFinishOptionRowProps>(({ size, finish, price, selected, onSelect, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", selected && "border-primary", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold tabular-nums text-foreground">{label ?? `${size}, ${finish}`}</p>
        <p className="m-0 text-xs tabular-nums text-muted-foreground">{price}</p>
      </div>
      <button type="button" aria-pressed={selected} aria-label={`${selected ? "Chosen" : "Choose"} ${size}, ${finish}`} onClick={onSelect} className={cn("h-8 shrink-0 appearance-none rounded-full border px-3 text-xs font-semibold text-foreground active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", selected ? "border-primary bg-primary/10" : "border-border bg-card hover:bg-muted")}>{selected ? "Chosen" : "Choose"}</button>
    </div>
  );
});
PrintSizeFinishOptionRow.displayName = "PrintSizeFinishOptionRow";
