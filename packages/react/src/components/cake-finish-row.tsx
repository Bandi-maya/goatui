"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CakeFinish {
  name: string;
  note: string;
}

/** Fondant or buttercream: the look of the thing. */
export interface CakeFinishRowProps extends React.HTMLAttributes<HTMLDivElement> {
  finishes?: CakeFinish[];
  /** Pre-picked finish for demos; null starts unpicked. */
  initialFinish?: string | null;
}

export const CakeFinishRow = React.forwardRef<HTMLDivElement, CakeFinishRowProps>(
  function CakeFinishRow(
    {
      className,
      finishes = [
        { name: "Fondant", note: "smooth and sharp-edged, the formal look" },
        { name: "Buttercream", note: "soft swirls, a homely look" },
      ],
      initialFinish = "Buttercream",
      ...props
    },
    ref
  ) {
    const [finish, setFinish] = React.useState<string | null>(initialFinish);
    const current = finishes.find((f) => f.name === finish);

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
          <p className="text-sm font-medium text-foreground">The finish</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            the look
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Same cake underneath; the finish is what the photos remember.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {finishes.map((f) => (
            <button
              key={f.name}
              type="button"
              aria-pressed={finish === f.name}
              onClick={() => setFinish(f.name)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                finish === f.name ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {f.name}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {current ? current.name + ": " + current.note + "." : "Pick a finish; both take the same filling."}
        </p>
      </div>
    );
  }
);

export default CakeFinishRow;
