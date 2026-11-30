"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "./trust-icons";

export interface VerifiedPurchaseTagProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Purchase date text shown after the label, such as "Oct 2026". */
  date?: string;
}

/** A small "Verified purchase" pill with a check, and an optional purchase date. */
const VerifiedPurchaseTag = React.forwardRef<HTMLSpanElement, VerifiedPurchaseTagProps>(({ date, className, ...props }, ref) => (
  <span ref={ref} className={cn("inline-flex h-7 items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 text-xs font-medium text-emerald-500", className)} {...props}>
    <CheckIcon className="h-3.5 w-3.5" /><span>Verified purchase{date && <span className="font-normal opacity-80">{", " + date}</span>}</span>
  </span>
));
VerifiedPurchaseTag.displayName = "VerifiedPurchaseTag";

export { VerifiedPurchaseTag };
