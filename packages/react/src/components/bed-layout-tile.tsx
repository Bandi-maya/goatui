"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BedCell { id: string; /** Short plant name. Leave out for an empty cell. */ plant?: string }

export interface BedLayoutTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  name: string;
  /** Cells in row order. */
  cells: readonly BedCell[];
  columns: number;
  /** Size text, for example 1.2 x 2.4 m. */
  size?: string;
  sun?: string;
  onCellSelect?: (id: string) => void;
}

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** A raised bed drawn as a grid. Planted cells show a short name, empty cells are dashed and say Free, and the footer counts planted against free cells. Cells are buttons when a handler is given. */
const BedLayoutTile = React.forwardRef<HTMLDivElement, BedLayoutTileProps>(({ name, cells, columns, size, sun, onCellSelect, className, ...props }, ref) => {
  const planted = cells.filter((c) => c.plant).length;
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2"><p className="text-sm font-semibold text-foreground">{name}</p><p className="text-xs text-muted-foreground">{[size, sun].filter(Boolean).join(", ")}</p></div>
      <div className="mt-2 grid gap-1 rounded-md border-2 border-foreground p-1" style={{ gridTemplateColumns: `repeat(${Math.max(columns, 1)}, minmax(0, 1fr))` }}>
        {cells.map((c) => {
          const cls = cn("flex min-h-12 items-center justify-center rounded-md border-2 px-0.5 text-center text-xs font-semibold", c.plant ? "border-foreground bg-foreground text-background" : "border-dashed border-border text-muted-foreground");
          const text = c.plant ?? "Free";
          return onCellSelect ? <button key={c.id} type="button" aria-label={c.plant ? `${c.plant}, cell ${c.id}` : `Free cell ${c.id}`} onClick={() => onCellSelect(c.id)} className={cn(cls, focus)}>{text}</button> : <div key={c.id} className={cls}>{text}</div>;
        })}
      </div>
      <p className="mt-2 text-xs text-muted-foreground">{planted} planted, {cells.length - planted} free.</p>
    </div>
  );
});
BedLayoutTile.displayName = "BedLayoutTile";

export { BedLayoutTile };
