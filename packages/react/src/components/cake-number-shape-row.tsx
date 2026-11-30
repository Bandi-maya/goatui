"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CakeShape {
  kind: string;
  price: string;
  note: string;
}

/** Number, letter and freeform shaped sponges. */
export interface CakeNumberShapeRowProps extends React.HTMLAttributes<HTMLDivElement> {
  shapes?: CakeShape[];
  /** Pre-picked shape index for demos; null starts unpicked. */
  initialShape?: number | null;
}

export const CakeNumberShapeRow = React.forwardRef<HTMLDivElement, CakeNumberShapeRowProps>(
  function CakeNumberShapeRow(
    {
      className,
      shapes = [
        { kind: "Numbers", price: "22 pounds a digit", note: "each digit is its own sponge" },
        { kind: "Letters", price: "22 pounds a letter", note: "spell a name in cake" },
        { kind: "Freeform", price: "priced by template", note: "unicorns, guitars, footballs" },
      ],
      initialShape = 0,
      ...props
    },
    ref
  ) {
    const [picked, setPicked] = React.useState<number | null>(initialShape);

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
          <p className="text-sm font-medium text-foreground">Shaped sponges</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            priced per shape
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          A big 5-0, an initial, a unicorn head: baked in shaped tins, filled like any layer.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {shapes.map((s, i) => (
            <button
              key={s.kind}
              type="button"
              aria-pressed={picked === i}
              onClick={() => setPicked(i)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                picked === i ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {s.kind}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {picked !== null
            ? shapes[picked].kind + ": " + shapes[picked].note + ", " + shapes[picked].price + "."
            : "Pick a shape; the template comes back with the sketch."}
        </p>
      </div>
    );
  }
);

export default CakeNumberShapeRow;
