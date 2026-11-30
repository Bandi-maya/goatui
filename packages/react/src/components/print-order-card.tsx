"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { MinusIcon, PlusIcon } from "../lib/icons";

export interface PrintSize {
  id: string;
  label: string;
  unitPrice: number;
}

const DEFAULT_SIZES: PrintSize[] = [
  { id: "4x6", label: "4x6 in", unitPrice: 12 },
  { id: "5x7", label: "5x7 in", unitPrice: 29 },
  { id: "8x10", label: "8x10 in", unitPrice: 79 },
];

const fmtIN = (n: number) => `Rs ${n.toLocaleString("en-IN")}`;

/** Order prints: per-size quantities with a running total. */
export interface PrintOrderCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onOrder"> {
  photoLabel?: string;
  sizes?: PrintSize[];
  onOrder?: (total: number) => void;
}

export const PrintOrderCard = React.forwardRef<HTMLDivElement, PrintOrderCardProps>(
  function PrintOrderCard(
    { className, photoLabel = "1 photo selected", sizes = DEFAULT_SIZES, onOrder, ...props },
    ref
  ) {
    const [qty, setQty] = React.useState<Record<string, number>>({ "4x6": 2 });
    const total = sizes.reduce((sum, s) => sum + (qty[s.id] ?? 0) * s.unitPrice, 0);

    const bump = (id: string, delta: number) =>
      setQty((q) => ({ ...q, [id]: Math.max(0, (q[id] ?? 0) + delta) }));

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <h4 className="font-serif text-lg text-foreground">Order prints</h4>
        <p className="mt-0.5 text-xs text-muted-foreground">{photoLabel}</p>
        <div className="mt-3 space-y-2">
          {sizes.map((s) => (
            <div key={s.id} className="flex items-center justify-between gap-2 text-sm">
              <span className="text-foreground">
                {s.label} <span className="text-xs text-muted-foreground tabular-nums">{fmtIN(s.unitPrice)} each</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <button
                  type="button"
                  aria-label={`Fewer ${s.label} prints`}
                  onClick={() => bump(s.id, -1)}
                  className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-border bg-transparent text-foreground"
                >
                  <MinusIcon className="h-3 w-3" />
                </button>
                <span className="w-4 text-center text-sm font-medium text-foreground tabular-nums">
                  {qty[s.id] ?? 0}
                </span>
                <button
                  type="button"
                  aria-label={`More ${s.label} prints`}
                  onClick={() => bump(s.id, 1)}
                  className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-border bg-transparent text-foreground"
                >
                  <PlusIcon className="h-3 w-3" />
                </button>
              </span>
            </div>
          ))}
        </div>
        <button
          type="button"
          disabled={total === 0}
          onClick={() => onOrder?.(total)}
          className="mt-3 w-full rounded-md border border-primary bg-primary px-3 py-2 text-sm font-medium text-primary-foreground disabled:opacity-40"
        >
          {total > 0 ? `Order prints · ${fmtIN(total)}` : "Pick at least one size"}
        </button>
      </div>
    );
  }
);

export default PrintOrderCard;
