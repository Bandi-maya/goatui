"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface OrganicCertificateStatusChipProps extends Base {
  status: "valid" | "expiring" | "expired";
}

/** Organic certificate status chip. Says Organic certified, Certificate expiring or Certificate expired. */
export const OrganicCertificateStatusChip = React.forwardRef<HTMLSpanElement, OrganicCertificateStatusChipProps>(({ status, className, label, ...props }, ref) => {
  const names = { valid: "Organic certified", expiring: "Certificate expiring", expired: "Certificate expired" } as const;
  return (
    <span ref={ref} className={cn("inline-flex h-6 items-center rounded-full px-2 text-xs font-semibold text-foreground", status === "valid" ? "bg-success/15" : status === "expiring" ? "bg-warning/20" : "bg-destructive/15", className)} {...props}>{label ?? names[status]}</span>
  );
});
OrganicCertificateStatusChip.displayName = "OrganicCertificateStatusChip";
