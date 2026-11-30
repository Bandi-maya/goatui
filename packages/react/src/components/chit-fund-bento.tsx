"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BentoErrandHeader, BentoKeyValueTile, BentoKeyValueRow, BentoUsersIcon } from "./bento-shared";

export interface ChitFundBentoProps extends React.ComponentPropsWithoutRef<"section"> {
  headerIcon?: React.ReactNode;
  title?: string;
  subtitle?: string;
  badge?: string;
  chitTitle?: string;
  chitRows?: BentoKeyValueRow[];
  positionTitle?: string;
  positionRows?: BentoKeyValueRow[];
  positionNote?: string;
}

/** Chit fund bento: month due header, chit terms and the member's position. */
const ChitFundBento = React.forwardRef<HTMLElement, ChitFundBentoProps>(
  (
    {
      headerIcon = <BentoUsersIcon size={18} />,
      title = "Chit month 8 of 20 · ₹5,000 due on the 5th",
      subtitle = "Lakshmi Chits · paper auction at the shop, first Sunday",
      badge = "Pay by 5th",
      chitTitle = "This chit",
      chitRows = [
        { label: "Monthly", value: "₹5,000" },
        { label: "Members", value: "20" },
        { label: "Full pot", value: "₹1,00,000" },
        { label: "Foreman fee", value: "5%" },
      ],
      positionTitle = "Your position",
      positionRows = [
        { label: "Months paid", value: "8" },
        { label: "Lifted yet", value: "Not yet" },
        { label: "Last winning bid", value: "₹78,000" },
        { label: "Plan", value: "Lift around month 16" },
      ],
      positionNote = "Carry the passbook to the auction; the foreman stamps each month",
      className,
      ...props
    },
    ref
  ) => (
    <section ref={ref} className={cn("grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2", className)} aria-label="Chit fund" {...props}>
      <BentoErrandHeader icon={headerIcon} title={title} subtitle={subtitle} badge={badge} />
      <BentoKeyValueTile title={chitTitle} rows={chitRows} />
      <BentoKeyValueTile title={positionTitle} rows={positionRows} note={positionNote} />
    </section>
  )
);
ChitFundBento.displayName = "ChitFundBento";

export { ChitFundBento };
