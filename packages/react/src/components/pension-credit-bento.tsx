"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BentoErrandHeader, BentoKeyValueTile, BentoKeyValueRow, BentoCertificateIcon } from "./bento-shared";

export interface PensionCreditBentoProps extends React.ComponentPropsWithoutRef<"section"> {
  headerIcon?: React.ReactNode;
  title?: string;
  subtitle?: string;
  badge?: string;
  creditsTitle?: string;
  creditsRows?: BentoKeyValueRow[];
  todoTitle?: string;
  todoRows?: BentoKeyValueRow[];
  todoNote?: string;
}

/** Pension credit bento: monthly credits and life-certificate to-dos. */
const PensionCreditBento = React.forwardRef<HTMLElement, PensionCreditBentoProps>(
  (
    {
      headerIcon = <BentoCertificateIcon size={18} />,
      title = "Pension credited Nov 1, ₹9,300",
      subtitle = "Thatha's SBI account, passbook updated on the 5th",
      badge = "On time",
      creditsTitle = "Recent credits",
      creditsRows = [
        { label: "Nov 1", value: "₹9,300" },
        { label: "Oct 1", value: "₹9,300" },
        { label: "Sep 12 arrears", value: "₹1,150" },
        { label: "Sep 1", value: "₹9,300" },
      ],
      todoTitle = "To-do",
      todoRows = [
        { label: "Life certificate", value: "Due Nov 30" },
        { label: "Jeevan Pramaan", value: "Post office or doorstep" },
        { label: "Doorstep via postman", value: "₹70, call ahead" },
      ],
      todoNote = "Post office queue is shortest before 10 AM",
      className,
      ...props
    },
    ref
  ) => (
    <section ref={ref} className={cn("grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2", className)} aria-label="Pension" {...props}>
      <BentoErrandHeader icon={headerIcon} title={title} subtitle={subtitle} badge={badge} />
      <BentoKeyValueTile title={creditsTitle} rows={creditsRows} />
      <BentoKeyValueTile title={todoTitle} rows={todoRows} note={todoNote} />
    </section>
  )
);
PensionCreditBento.displayName = "PensionCreditBento";

export { PensionCreditBento };
