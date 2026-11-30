"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BentoErrandHeader, BentoKeyValueTile, BentoKeyValueRow } from "./bento-shared";

export interface ScooterPapersBentoProps extends React.ComponentPropsWithoutRef<"section"> {
  headerIcon?: React.ReactNode;
  title?: string;
  subtitle?: string;
  badge?: string;
  walletTitle?: string;
  walletRows?: BentoKeyValueRow[];
  upkeepTitle?: string;
  upkeepRows?: BentoKeyValueRow[];
  upkeepNote?: string;
}

/** Scooter papers bento: document wallet and upkeep due dates. */
const ScooterPapersBento = React.forwardRef<HTMLElement, ScooterPapersBentoProps>(
  (
    {
      headerIcon,
      title = "Activa KA-05, PUC expires Dec 14",
      subtitle = "Test at the bunk near Domlur flyover, takes ten minutes",
      badge = "16 days left",
      walletTitle = "Document wallet",
      walletRows = [
        { label: "PUC certificate", value: "Dec 14, renew" },
        { label: "Insurance, third party", value: "Mar 2027" },
        { label: "RC book", value: "Valid, in the box" },
        { label: "Driving licence", value: "2031, LM-NT" },
      ],
      upkeepTitle = "Upkeep",
      upkeepRows = [
        { label: "Last service", value: "Sep 28, 14,200 km" },
        { label: "Next due", value: "16,000 km or Dec" },
        { label: "PUC fee", value: "₹80 at the bunk" },
      ],
      upkeepNote = "Photo of the RC on the phone counts at most checks",
      className,
      ...props
    },
    ref
  ) => (
    <section ref={ref} className={cn("grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2", className)} aria-label="Scooter papers" {...props}>
      <BentoErrandHeader icon={headerIcon} title={title} subtitle={subtitle} badge={badge} badgeTone="destructive" />
      <BentoKeyValueTile title={walletTitle} rows={walletRows} />
      <BentoKeyValueTile title={upkeepTitle} rows={upkeepRows} note={upkeepNote} />
    </section>
  )
);
ScooterPapersBento.displayName = "ScooterPapersBento";

export { ScooterPapersBento };
