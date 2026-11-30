"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BentoErrandHeader, BentoKeyValueTile, BentoKeyValueRow, BentoFlameIcon } from "./bento-shared";

export interface LpgBookingBentoProps extends React.ComponentPropsWithoutRef<"section"> {
  headerIcon?: React.ReactNode;
  title?: string;
  subtitle?: string;
  badge?: string;
  bookingTitle?: string;
  bookingRows?: BentoKeyValueRow[];
  deliveryTitle?: string;
  deliveryRows?: BentoKeyValueRow[];
  deliveryNote?: string;
}

/** LPG booking bento: cylinder booking status and delivery checklist. */
const LpgBookingBento = React.forwardRef<HTMLElement, LpgBookingBentoProps>(
  (
    {
      headerIcon = <BentoFlameIcon size={18} />,
      title = "Cylinder booked Tuesday ₹903",
      subtitle = "Indane, agency on the main road · second cylinder half full",
      badge = "Delivery Sat",
      bookingTitle = "Booking",
      bookingRows = [
        { label: "Booked", value: "Tuesday, IVRS" },
        { label: "Amount", value: "₹903" },
        { label: "Subsidy", value: "Credited later" },
        { label: "Last refill", value: "38 days back" },
      ],
      deliveryTitle = "At delivery",
      deliveryRows = [
        { label: "OTP", value: "Comes by SMS" },
        { label: "Empty", value: "Keep it ready" },
        { label: "Seal check", value: "Before paying" },
        { label: "Weight", value: "On the slip" },
      ],
      deliveryNote = "Pay only against the OTP and the printed slip",
      className,
      ...props
    },
    ref
  ) => (
    <section ref={ref} className={cn("grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2", className)} aria-label="LPG booking" {...props}>
      <BentoErrandHeader icon={headerIcon} title={title} subtitle={subtitle} badge={badge} />
      <BentoKeyValueTile title={bookingTitle} rows={bookingRows} />
      <BentoKeyValueTile title={deliveryTitle} rows={deliveryRows} note={deliveryNote} />
    </section>
  )
);
LpgBookingBento.displayName = "LpgBookingBento";

export { LpgBookingBento };
