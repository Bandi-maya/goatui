"use client";

import * as React from "react";
import { cn } from "../lib/utils";

function QrGlyph() {
  const cells = [
    "1110111", "1010101", "1110111", "0001000",
    "1101110", "1000101", "1110111",
  ];
  return (
    <div
      aria-hidden="true"
      className="grid shrink-0 grid-cols-7 gap-[2px] rounded-md border border-border bg-card p-2"
    >
      {cells.flatMap((row, r) =>
        row.split("").map((c, i) => (
          <span
            key={`${r}-${i}`}
            className={cn("h-2 w-2 rounded-[1px]", c === "1" ? "bg-foreground" : "bg-transparent")}
          />
        ))
      )}
    </div>
  );
}

/** Scan-to-order QR block with the table number. */
export interface TableQRCodeCardProps extends React.HTMLAttributes<HTMLDivElement> {
  tableNumber?: string;
  restaurant?: string;
  onPrint?: () => void;
}

export const TableQRCodeCard = React.forwardRef<HTMLDivElement, TableQRCodeCardProps>(
  function TableQRCodeCard(
    { className, tableNumber = "T-12", restaurant = "Dakshin House", onPrint, ...props },
    ref
  ) {
    return (
      <div
        ref={ref}
        className={cn(
          "flex items-center gap-3 rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <QrGlyph />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-foreground">Scan to order</p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {restaurant} · Table {tableNumber}
          </p>
          <button
            type="button"
            onClick={onPrint}
            className="mt-2 rounded-md border border-border bg-transparent px-2.5 py-1 text-xs font-medium text-foreground"
          >
            Print table card
          </button>
        </div>
      </div>
    );
  }
);

export default TableQRCodeCard;
