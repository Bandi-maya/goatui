"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { cardShell, money, pillButton } from "../lib/np-utils";

export interface DonationReceiptCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children"> {
  donor: string;
  amount: number;
  date: string;
  receiptNumber: string;
  organization?: string;
  /** Portion that is tax deductible. Omit when not known. */
  deductible?: number;
  currency?: string;
  onDownload?: () => void;
}

/** A donation receipt summary with the deductible portion and a download button. */
const DonationReceiptCard = React.forwardRef<HTMLDivElement, DonationReceiptCardProps>(({ donor, amount, date, receiptNumber, organization, deductible, currency = "$", onDownload, className, ...props }, ref) => (
  <div ref={ref} className={cn(cardShell, "max-w-[360px]", className)} {...props}>
    <strong className="block text-sm">Thank you, {donor}</strong>
    {organization ? <span className="text-xs text-muted-foreground">{organization}</span> : null}
    <dl className="mt-3 divide-y divide-border text-sm">
      <div className="flex justify-between py-1.5"><dt className="text-muted-foreground">Gift</dt><dd className="font-bold tabular-nums">{money(amount, currency)}</dd></div>
      {deductible !== undefined ? <div className="flex justify-between py-1.5"><dt className="text-muted-foreground">Tax deductible</dt><dd className="tabular-nums">{money(deductible, currency)}</dd></div> : null}
      <div className="flex justify-between py-1.5"><dt className="text-muted-foreground">Date</dt><dd>{date}</dd></div>
      <div className="flex justify-between py-1.5"><dt className="text-muted-foreground">Receipt</dt><dd className="tabular-nums">{receiptNumber}</dd></div>
    </dl>
    {onDownload ? <button type="button" onClick={onDownload} className={cn(pillButton, "mt-3 w-full bg-secondary text-secondary-foreground")}>Download receipt</button> : null}
  </div>
));
DonationReceiptCard.displayName = "DonationReceiptCard";

export { DonationReceiptCard };
