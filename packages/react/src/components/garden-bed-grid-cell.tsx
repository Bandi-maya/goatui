"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface GardenBedGridCellProps extends Base {
  /** Plant name, or empty for an empty cell. */
  plant?: string;
  /** Position text for the name, for example "Row 2, column 3". */
  position: string;
  selected?: boolean;
  onSelect?: () => void;
}

/** One cell of a garden bed grid. Empty cells read "Empty". Becomes a toggle button when onSelect is set. */
export const GardenBedGridCell = React.forwardRef<HTMLElement, GardenBedGridCellProps>(({ plant, position, selected, onSelect, className, label, ...props }, ref) => {
  const cls = cn("box-border grid h-16 w-16 place-items-center rounded-lg border p-1 text-center text-[11px] font-semibold leading-tight", plant ? "border-border bg-card text-foreground" : "border-dashed border-border bg-transparent text-muted-foreground", selected && "border-primary ring-2 ring-primary", className);
  const text = plant ?? "Empty";
  const name = `${position}: ${label ?? text}`;
  return onSelect
    ? <button ref={ref as React.Ref<HTMLButtonElement>} type="button" aria-pressed={!!selected} aria-label={name} onClick={onSelect} className={cn(cls, "appearance-none transition-transform active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring")} {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}><span className="line-clamp-2">{text}</span></button>
    : <div ref={ref as React.Ref<HTMLDivElement>} role="img" aria-label={name} className={cls} {...(props as React.HTMLAttributes<HTMLDivElement>)}><span className="line-clamp-2">{text}</span></div>;
});
GardenBedGridCell.displayName = "GardenBedGridCell";
