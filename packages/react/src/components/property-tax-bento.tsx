"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BentoErrandHeader, BentoKeyValueTile, BentoKeyValueRow, BentoFileIcon } from "./bento-shared";

export interface PropertyTaxBentoProps extends React.ComponentPropsWithoutRef<"section"> {
  headerIcon?: React.ReactNode;
  title?: string;
  subtitle?: string;
  badge?: string;
  yearTitle?: string;
  yearRows?: BentoKeyValueRow[];
  recordsTitle?: string;
  recordsRows?: BentoKeyValueRow[];
  recordsNote?: string;
}

/** Property tax bento: paid header, this year's assessment and records. */
const PropertyTaxBento = React.forwardRef<HTMLElement, PropertyTaxBentoProps>(
  (
    {
      headerIcon = <BentoFileIcon size={18} />,
      title = "Property tax paid ₹6,240",
      subtitle = "BBMP, PID on the ward receipt · early-bird rebate taken",
      badge = "Receipt saved",
      yearTitle = "This year",
      yearRows = [
        { label: "Assessment", value: "₹6,570" },
        { label: "Rebate 5%", value: "-₹330" },
        { label: "Paid", value: "April, UPI" },
        { label: "Due next", value: "April 2027" },
      ],
      recordsTitle = "Records",
      recordsRows = [
        { label: "PID", value: "Ward 132, site 14" },
        { label: "Khata", value: "A khata, clean" },
        { label: "Receipt", value: "PDF in email" },
        { label: "Cess", value: "Included" },
      ],
      recordsNote = "Keep ten years of receipts for the khata transfer",
      className,
      ...props
    },
    ref
  ) => (
    <section ref={ref} className={cn("grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2", className)} aria-label="Property tax" {...props}>
      <BentoErrandHeader icon={headerIcon} title={title} subtitle={subtitle} badge={badge} />
      <BentoKeyValueTile title={yearTitle} rows={yearRows} />
      <BentoKeyValueTile title={recordsTitle} rows={recordsRows} note={recordsNote} />
    </section>
  )
);
PropertyTaxBento.displayName = "PropertyTaxBento";

export { PropertyTaxBento };
