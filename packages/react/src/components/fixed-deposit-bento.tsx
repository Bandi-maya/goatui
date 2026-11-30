"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BentoErrandHeader, BentoKeyValueTile, BentoKeyValueRow, BentoBankIcon } from "./bento-shared";

export interface FixedDepositBentoProps extends React.ComponentPropsWithoutRef<"section"> {
  headerIcon?: React.ReactNode;
  title?: string;
  subtitle?: string;
  badge?: string;
  depositTitle?: string;
  depositRows?: BentoKeyValueRow[];
  maturityTitle?: string;
  maturityRows?: BentoKeyValueRow[];
  maturityNote?: string;
}

/** Fixed deposit bento: maturity header, deposit terms and maturity instructions. */
const FixedDepositBento = React.forwardRef<HTMLElement, FixedDepositBentoProps>(
  (
    {
      headerIcon = <BentoBankIcon size={18} />,
      title = "FD matures March 12 · ₹2,40,000",
      subtitle = "SBI main branch · RD closed into this deposit",
      badge = "Maturity soon",
      depositTitle = "Deposit",
      depositRows = [
        { label: "Principal", value: "₹2,00,000" },
        { label: "Rate", value: "7.1% yearly" },
        { label: "Matures", value: "March 12" },
        { label: "Interest", value: "₹40,000" },
      ],
      maturityTitle = "On maturity",
      maturityRows = [
        { label: "Instruction", value: "Credit to SB" },
        { label: "Auto-renew", value: "Off" },
        { label: "Form 15H", value: "Submitted" },
        { label: "Nominee", value: "Amma, updated" },
      ],
      maturityNote = "Break early only for a real emergency; penalty 1%",
      className,
      ...props
    },
    ref
  ) => (
    <section ref={ref} className={cn("grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2", className)} aria-label="Fixed deposit" {...props}>
      <BentoErrandHeader icon={headerIcon} title={title} subtitle={subtitle} badge={badge} />
      <BentoKeyValueTile title={depositTitle} rows={depositRows} />
      <BentoKeyValueTile title={maturityTitle} rows={maturityRows} note={maturityNote} />
    </section>
  )
);
FixedDepositBento.displayName = "FixedDepositBento";

export { FixedDepositBento };
