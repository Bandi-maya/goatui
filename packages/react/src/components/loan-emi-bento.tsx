"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BentoErrandHeader, BentoKeyValueTile, BentoKeyValueRow, BentoBankIcon } from "./bento-shared";

export interface LoanEMIBentoProps extends React.ComponentPropsWithoutRef<"section"> {
  headerIcon?: React.ReactNode;
  title?: string;
  subtitle?: string;
  badge?: string;
  loanTitle?: string;
  loanRows?: BentoKeyValueRow[];
  yearTitle?: string;
  yearRows?: BentoKeyValueRow[];
  yearNote?: string;
}

/** Loan EMI bento: EMI due header, loan terms and this year's payment record. */
const LoanEMIBento = React.forwardRef<HTMLElement, LoanEMIBentoProps>(
  (
    {
      headerIcon = <BentoBankIcon size={18} />,
      title = "Tractor loan EMI Dec 15 ₹9,850",
      subtitle = "Kaveri Grameena Bank, auto-debit from the SB account",
      badge = "Auto-debit on",
      loanTitle = "Loan",
      loanRows = [
        { label: "EMI", value: "₹9,850 monthly" },
        { label: "Principal left", value: "₹3,40,000" },
        { label: "Rate", value: "9.4% yearly" },
        { label: "Tenure left", value: "41 of 60 months" },
      ],
      yearTitle = "This year",
      yearRows = [
        { label: "EMIs paid", value: "11 of 12" },
        { label: "Missed", value: "None" },
        { label: "Receipts", value: "Email folder" },
      ],
      yearNote = "Keep the account funded by the 14th",
      className,
      ...props
    },
    ref
  ) => (
    <section ref={ref} className={cn("grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2", className)} aria-label="Loan EMI" {...props}>
      <BentoErrandHeader icon={headerIcon} title={title} subtitle={subtitle} badge={badge} />
      <BentoKeyValueTile title={loanTitle} rows={loanRows} />
      <BentoKeyValueTile title={yearTitle} rows={yearRows} note={yearNote} />
    </section>
  )
);
LoanEMIBento.displayName = "LoanEMIBento";

export { LoanEMIBento };
