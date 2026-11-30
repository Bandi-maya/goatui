"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MedicineDeliveryRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Order text, for example 2 medicines. */
  order: string;
  /** Current step: 0 packed, 1 out for delivery, 2 delivered. Supplied by the parent. */
  step: 0 | 1 | 2;
  /** Delivery window or time text, for example Today 2:00 pm to 4:00 pm. */
  window: string;
  /** Whether someone must be home to sign. */
  signature?: boolean;
}

/** A delivery status row. The order, a three step track (Packed, Out for delivery, Delivered) with the steps reached solid and the current one named in words, the delivery window and a Signature needed mark when someone must be home. */
const MedicineDeliveryRow = React.forwardRef<HTMLDivElement, MedicineDeliveryRowProps>(({ order, step, window: win, signature, className, ...props }, ref) => {
  const steps = ["Packed", "Out for delivery", "Delivered"];
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", step === 1 ? "border-foreground" : "border-border", className)} {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="text-sm font-semibold text-foreground">{order}</p><p role="status" className="text-xs font-semibold text-foreground">{steps[step]}</p></div>
      <ol className="mt-2 flex gap-1.5">{steps.map((s, i) => <li key={s} aria-current={i === step ? "step" : undefined} className="min-w-0 flex-1"><span className={cn("block h-2 rounded-md border-2 border-foreground", i <= step ? "bg-foreground" : "bg-card", i < step && "opacity-60")} /><span className={cn("mt-1 block text-[11px] leading-tight", i === step ? "font-semibold text-foreground" : "text-muted-foreground")}>{s}</span></li>)}</ol>
      <p className="mt-2 text-xs text-foreground">{step === 2 ? `Delivered ${win}` : win}</p>
      {signature && step < 2 && <p className="mt-1 inline-flex items-center gap-1 rounded-md border-2 border-dashed border-foreground px-1.5 py-0.5 text-xs font-semibold text-foreground">Signature needed, someone must be home</p>}
    </div>
  );
});
MedicineDeliveryRow.displayName = "MedicineDeliveryRow";

export { MedicineDeliveryRow };
