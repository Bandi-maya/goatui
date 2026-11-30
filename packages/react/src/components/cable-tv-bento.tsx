"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BentoErrandHeader, BentoKeyValueTile, BentoKeyValueRow, BentoTvIcon } from "./bento-shared";

export interface CableTVBentoProps extends React.ComponentPropsWithoutRef<"section"> {
  headerIcon?: React.ReactNode;
  title?: string;
  subtitle?: string;
  badge?: string;
  packsTitle?: string;
  packsRows?: BentoKeyValueRow[];
  totalNote?: string;
  boxesTitle?: string;
  boxesIcon?: React.ReactNode;
  boxesRows?: BentoKeyValueRow[];
  boxesNote?: string;
}

/** Cable TV bento: monthly bill, pack breakup and boxes/payment history. */
const CableTVBento = React.forwardRef<HTMLElement, CableTVBentoProps>(
  (
    {
      headerIcon = <BentoTvIcon size={18} />,
      title = "Cable bill due Dec 5, ₹350",
      subtitle = "Muniraju collects on Sunday morning, cash or UPI",
      badge = "Monthly",
      packsTitle = "This month's packs",
      packsRows = [
        { label: "Kannada basic", value: "₹220" },
        { label: "Sports add-on", value: "₹60" },
        { label: "Movies pack", value: "₹40" },
        { label: "Set-top rental", value: "₹30" },
      ],
      totalNote = "Total ₹350, same since March",
      boxesTitle = "Boxes and payments",
      boxesIcon = <BentoTvIcon size={13} className="shrink-0 text-primary" />,
      boxesRows = [
        { label: "Nov 5 paid", value: "₹350, UPI" },
        { label: "Oct 6 paid", value: "₹350, cash" },
        { label: "Main box", value: "Hall TV" },
        { label: "Second box", value: "Ajji's room" },
      ],
      boxesNote = "If the signal freezes, call Muniraju, not the helpline",
      className,
      ...props
    },
    ref
  ) => (
    <section ref={ref} className={cn("grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2", className)} aria-label="Cable TV" {...props}>
      <BentoErrandHeader icon={headerIcon} title={title} subtitle={subtitle} badge={badge} badgeTone="muted" />
      <BentoKeyValueTile title={packsTitle} rows={packsRows} note={totalNote} noteStrong />
      <BentoKeyValueTile title={boxesTitle} titleIcon={boxesIcon} rows={boxesRows} note={boxesNote} />
    </section>
  )
);
CableTVBento.displayName = "CableTVBento";

export { CableTVBento };
