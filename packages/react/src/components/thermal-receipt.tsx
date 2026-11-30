"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Barcode, useDrag } from "../lib/card-motion";

export interface ReceiptLine {
  label: string;
  amount: string;
}

export interface ThermalReceiptProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  merchant: string;
  address?: string;
  stamp?: string;
  lines: readonly ReceiptLine[];
  subtotal?: string;
  paidWith?: ReceiptLine;
  total: string;
  thanks?: string;
  receiptNo?: string;
}

/** A paper receipt you can drag around. Arrow keys move it, Escape returns it. */
const ThermalReceipt = React.forwardRef<HTMLDivElement, ThermalReceiptProps>(
  ({ merchant, address, stamp, lines, subtotal, paidWith, total, thanks, receiptNo, className, style, ...props }, ref) => {
    const drag = useDrag();
    return (
      <div
        ref={ref}
        role="group"
        aria-roledescription="Draggable card"
        aria-label="Receipt. Arrow keys move it, Escape returns it."
        tabIndex={0}
        className={cn(
          "w-full max-w-[300px] touch-none select-none rounded-sm border border-border bg-card p-5 font-mono text-xs text-card-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          drag.held ? "cursor-grabbing shadow-xl" : "cursor-grab shadow-md",
          className
        )}
        style={{ ...style, transform: `translate(${drag.x.toFixed(1)}px, ${drag.y.toFixed(1)}px) rotate(${drag.rot.toFixed(2)}deg)` }}
        {...drag.dragProps}
        {...props}
      >
        <header className="mb-3 flex flex-col items-center gap-0.5 border-b border-dashed border-border pb-3 text-center">
          <strong className="text-sm uppercase tracking-wide">{merchant}</strong>
          {address ? <span className="text-muted-foreground">{address}</span> : null}
          {stamp ? <span className="text-muted-foreground">{stamp}</span> : null}
        </header>
        <table className="w-full">
          <tbody>
            {lines.map((l, i) => (
              <tr key={`${l.label}-${i}`}>
                <td className="py-0.5 pr-2">{l.label}</td>
                <td className="py-0.5 text-right tabular-nums">{l.amount}</td>
              </tr>
            ))}
          </tbody>
          <tfoot className="border-t border-dashed border-border">
            {subtotal ? (
              <tr>
                <td className="pt-2">Subtotal</td>
                <td className="pt-2 text-right tabular-nums">{subtotal}</td>
              </tr>
            ) : null}
            {paidWith ? (
              <tr>
                <td>{paidWith.label}</td>
                <td className="text-right tabular-nums">{paidWith.amount}</td>
              </tr>
            ) : null}
            <tr className="text-sm font-bold">
              <td className="pt-1">Total</td>
              <td className="pt-1 text-right tabular-nums">{total}</td>
            </tr>
          </tfoot>
        </table>
        <div className="mt-4 flex flex-col items-center gap-2 border-t border-dashed border-border pt-3 text-muted-foreground">
          {thanks ? <span>{thanks}</span> : null}
          <Barcode seed={receiptNo ? receiptNo.length * 53 + 11 : 4471} className="h-10 text-foreground" />
          {receiptNo ? <span>{receiptNo}</span> : null}
        </div>
      </div>
    );
  }
);
ThermalReceipt.displayName = "ThermalReceipt";

export { ThermalReceipt };
