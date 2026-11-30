"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PaymentPlanRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  treatment?: string;
  installment?: number;
  totalInstallments?: number;
  amountPerInstallment?: string;
  nextDue?: string;
}

/** Payment plan row: treatment installments paid, next one due. */
export const PaymentPlanRow = React.forwardRef<HTMLDivElement, PaymentPlanRowProps>(function PaymentPlanRow(
  {
    className,
    treatment = "Aligner course",
    installment = 3,
    totalInstallments = 6,
    amountPerInstallment = "₹7,500",
    nextDue = "1 Dec",
    ...props
  },
  ref
) {
  const paid = installment;
  return (
    <div ref={ref} className={cn("w-full max-w-sm", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="min-w-0 break-words text-sm font-medium text-foreground">{treatment}</p>
        <p className="shrink-0 text-xs tabular-nums text-muted-foreground">
          <span className="font-semibold text-foreground">{paid} of {totalInstallments}</span> paid
        </p>
      </div>
      <div className="mt-1.5 flex gap-1" role="img" aria-label={`${paid} of ${totalInstallments} installments paid`}>
        {Array.from({ length: totalInstallments }, (_, i) => (
          <span key={i} className={cn("h-1.5 flex-1 rounded-full", i < paid ? "bg-success" : "bg-muted")} />
        ))}
      </div>
      <p className="mt-1.5 break-words text-xs text-muted-foreground">
        Next <span className="font-medium tabular-nums text-foreground">{amountPerInstallment}</span> on {nextDue}
      </p>
    </div>
  );
});
