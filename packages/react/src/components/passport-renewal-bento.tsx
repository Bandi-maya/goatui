"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BentoErrandHeader, BentoKeyValueTile, BentoKeyValueRow } from "./bento-shared";

export interface PassportRenewalBentoProps extends React.ComponentPropsWithoutRef<"section"> {
  headerIcon?: React.ReactNode;
  title?: string;
  subtitle?: string;
  badge?: string;
  docsTitle?: string;
  docsRows?: BentoKeyValueRow[];
  statusTitle?: string;
  statusRows?: BentoKeyValueRow[];
  statusNote?: string;
}

/** Passport renewal bento: appointment header, packed documents and status. */
const PassportRenewalBento = React.forwardRef<HTMLElement, PassportRenewalBentoProps>(
  (
    {
      headerIcon,
      title = "Passport renewal Dec 3, 9:45 AM",
      subtitle = "Lalbagh PSK, reach by 9:30, entry at gate 2",
      badge = "Booked",
      docsTitle = "Documents packed",
      docsRows = [
        { label: "Old passport", value: "Original, in the file" },
        { label: "Aadhaar copies", value: "Two, self-attested" },
        { label: "Address proof", value: "EB bill, November" },
        { label: "Photos", value: "Not needed, clicked there" },
      ],
      statusTitle = "Status",
      statusRows = [
        { label: "Fees paid", value: "₹1,500, Nov 24" },
        { label: "Police verification", value: "Done Nov 20" },
        { label: "Beat constable", value: "Signed, no objection" },
      ],
      statusNote = "Keep the SMS with the ARN handy at the gate",
      className,
      ...props
    },
    ref
  ) => (
    <section ref={ref} className={cn("grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2", className)} aria-label="Passport renewal" {...props}>
      <BentoErrandHeader icon={headerIcon} title={title} subtitle={subtitle} badge={badge} />
      <BentoKeyValueTile title={docsTitle} rows={docsRows} />
      <BentoKeyValueTile title={statusTitle} rows={statusRows} note={statusNote} />
    </section>
  )
);
PassportRenewalBento.displayName = "PassportRenewalBento";

export { PassportRenewalBento };
