"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface PaintSwatchRowProps extends Base {
  name: string;
  /** Maker code, for example "SW 7029". */
  code?: string;
  /** CSS color for the chip. */
  color: string;
  /** Finish, for example "Matte". */
  sheen?: string;
  selected?: boolean;
  onPick?: () => void;
}

/** Paint colour swatch row. The chosen colour says Selected. */
export const PaintSwatchRow = React.forwardRef<HTMLDivElement, PaintSwatchRowProps>(({ name, code, color, sheen, selected, onPick, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", selected ? "border-primary" : "", className)} {...props}>
    <span aria-hidden className="h-9 w-9 shrink-0 rounded-md border border-border" style={{ backgroundColor: color }} />
    <div className="w-0 min-w-0 flex-1">
      <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? name}</p>
      <p className="m-0 break-words text-xs tabular-nums text-muted-foreground">{[code, sheen].filter(Boolean).join(" \u00b7 ")}</p>
    </div>
    {selected && <span className="shrink-0 text-xs font-semibold text-foreground">Selected</span>}
    {onPick && !selected && <button type="button" onClick={onPick} aria-label={`Use ${name}`} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Use</button>}
  </div>
));
PaintSwatchRow.displayName = "PaintSwatchRow";
