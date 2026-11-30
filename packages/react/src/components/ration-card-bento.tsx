"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BentoErrandHeader, BentoKeyValueTile, BentoKeyValueRow, BentoCardIcon } from "./bento-shared";

export interface RationCardBentoProps extends React.ComponentPropsWithoutRef<"section"> {
  headerIcon?: React.ReactNode;
  title?: string;
  subtitle?: string;
  badge?: string;
  monthTitle?: string;
  monthRows?: BentoKeyValueRow[];
  cardTitle?: string;
  cardRows?: BentoKeyValueRow[];
  cardNote?: string;
}

/** Ration card bento: monthly draw status and card details. */
const RationCardBento = React.forwardRef<HTMLElement, RationCardBentoProps>(
  (
    {
      headerIcon = <BentoCardIcon size={18} />,
      title = "Ration drawn for June, sugar pending",
      subtitle = "Shop No. 12, 3rd Cross · queue moves fast before ten",
      badge = "Card verified",
      monthTitle = "This month",
      monthRows = [
        { label: "Rice", value: "10 kg, drawn" },
        { label: "Wheat", value: "5 kg, drawn" },
        { label: "Sugar", value: "1 kg, pending" },
        { label: "Kerosene", value: "2 L, drawn" },
      ],
      cardTitle = "Card",
      cardRows = [
        { label: "Members", value: "Four" },
        { label: "Shop", value: "No. 12, 3rd Cross" },
        { label: "Aadhaar", value: "All linked" },
        { label: "Next draw", value: "1st of July" },
      ],
      cardNote = "Sugar restocks Friday; carry the card and a bag",
      className,
      ...props
    },
    ref
  ) => (
    <section ref={ref} className={cn("grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2", className)} aria-label="Ration card" {...props}>
      <BentoErrandHeader icon={headerIcon} title={title} subtitle={subtitle} badge={badge} />
      <BentoKeyValueTile title={monthTitle} rows={monthRows} />
      <BentoKeyValueTile title={cardTitle} rows={cardRows} note={cardNote} />
    </section>
  )
);
RationCardBento.displayName = "RationCardBento";

export { RationCardBento };
