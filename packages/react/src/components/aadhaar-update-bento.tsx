"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BentoErrandHeader, BentoKeyValueTile, BentoKeyValueRow, BentoFingerprintIcon } from "./bento-shared";

export interface AadhaarUpdateBentoProps extends React.ComponentPropsWithoutRef<"section"> {
  headerIcon?: React.ReactNode;
  title?: string;
  subtitle?: string;
  badge?: string;
  proofsTitle?: string;
  proofsRows?: BentoKeyValueRow[];
  counterTitle?: string;
  counterRows?: BentoKeyValueRow[];
  counterNote?: string;
}

/** Aadhaar update bento: appointment header, proofs carried and counter details. */
const AadhaarUpdateBento = React.forwardRef<HTMLElement, AadhaarUpdateBentoProps>(
  (
    {
      headerIcon = <BentoFingerprintIcon size={18} />,
      title = "Aadhaar address update Dec 5, 11 AM",
      subtitle = "Seva Kendra, Jayanagar, token A-142",
      badge = "Token taken",
      proofsTitle = "Proofs carried",
      proofsRows = [
        { label: "EB bill", value: "November, original" },
        { label: "Rental agreement", value: "Notarised copy" },
        { label: "Old Aadhaar", value: "Original + copy" },
        { label: "Passport photos", value: "Not needed there" },
      ],
      counterTitle = "At the counter",
      counterRows = [
        { label: "Fee", value: "₹50, UPI" },
        { label: "Biometrics", value: "Both thumbs, done" },
        { label: "URN", value: "On the receipt" },
      ],
      counterNote = "Track the URN on the portal in 3 days",
      className,
      ...props
    },
    ref
  ) => (
    <section ref={ref} className={cn("grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2", className)} aria-label="Aadhaar update" {...props}>
      <BentoErrandHeader icon={headerIcon} title={title} subtitle={subtitle} badge={badge} />
      <BentoKeyValueTile title={proofsTitle} rows={proofsRows} />
      <BentoKeyValueTile title={counterTitle} rows={counterRows} note={counterNote} />
    </section>
  )
);
AadhaarUpdateBento.displayName = "AadhaarUpdateBento";

export { AadhaarUpdateBento };
