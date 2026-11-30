"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface CertificateEligibilityChipProps extends Base {
  /** Modules finished. */
  done: number;
  /** Modules needed for the certificate. */
  required: number;
}

/** Certificate eligibility chip. Says Certificate earned or N modules to go. */
export const CertificateEligibilityChip = React.forwardRef<HTMLSpanElement, CertificateEligibilityChipProps>(({ done, required, className, label, ...props }, ref) => {
  const left = Math.max(0, required - done);
  const text = left === 0 ? "Certificate earned" : `${left} ${left === 1 ? "module" : "modules"} to go`;
  return (
    <span ref={ref} className={cn("inline-flex h-6 items-center rounded-full px-2 text-xs font-semibold tabular-nums text-foreground", done >= required ? "bg-success/15" : "bg-muted", className)} {...props}>{label ?? text}</span>
  );
});
CertificateEligibilityChip.displayName = "CertificateEligibilityChip";
