"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BentoErrandHeader, BentoKeyValueTile, BentoKeyValueRow, BentoCertificateIcon } from "./bento-shared";

export interface GoldSchemeBentoProps extends React.ComponentPropsWithoutRef<"section"> {
  headerIcon?: React.ReactNode;
  title?: string;
  subtitle?: string;
  badge?: string;
  planTitle?: string;
  planRows?: BentoKeyValueRow[];
  maturityTitle?: string;
  maturityRows?: BentoKeyValueRow[];
  maturityNote?: string;
}

/** Gold scheme bento: jeweller savings plan progress and maturity details. */
const GoldSchemeBento = React.forwardRef<HTMLElement, GoldSchemeBentoProps>(
  (
    {
      headerIcon = <BentoCertificateIcon size={18} />,
      title = "Gold scheme month 7 of 11 · ₹5,000 a month",
      subtitle = "Bhima Jewellers · 11+1 plan, twelfth month free",
      badge = "On track",
      planTitle = "The plan",
      planRows = [
        { label: "Monthly", value: "₹5,000" },
        { label: "Months paid", value: "7" },
        { label: "Bonus", value: "Twelfth free" },
        { label: "Matures", value: "January" },
      ],
      maturityTitle = "At maturity",
      maturityRows = [
        { label: "Total value", value: "₹60,000" },
        { label: "Meant for", value: "Chain for Amma" },
        { label: "Making charges", value: "Waived on select" },
        { label: "Receipts", value: "Pink pouch, almirah" },
      ],
      maturityNote = "Pay by the 10th every month; a missed month loses the bonus",
      className,
      ...props
    },
    ref
  ) => (
    <section ref={ref} className={cn("grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2", className)} aria-label="Gold scheme" {...props}>
      <BentoErrandHeader icon={headerIcon} title={title} subtitle={subtitle} badge={badge} />
      <BentoKeyValueTile title={planTitle} rows={planRows} />
      <BentoKeyValueTile title={maturityTitle} rows={maturityRows} note={maturityNote} />
    </section>
  )
);
GoldSchemeBento.displayName = "GoldSchemeBento";

export { GoldSchemeBento };
