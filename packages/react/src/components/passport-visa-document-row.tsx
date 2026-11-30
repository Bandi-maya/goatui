"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export type DocumentState = "valid" | "expiring" | "expired" | "missing";

export interface PassportVisaDocumentRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  document?: string;
  holder?: string;
  detail?: string;
  state?: DocumentState;
}

const LABEL: Record<DocumentState, string> = { valid: "Valid", expiring: "Expiring soon", expired: "Expired", missing: "Missing" };
const TONE: Record<DocumentState, string> = {
  valid: "border-success/40 bg-success/10 text-success",
  expiring: "border-warning/40 bg-warning/10 text-warning",
  expired: "border-destructive/40 bg-destructive/10 text-destructive",
  missing: "border-destructive/40 bg-destructive/10 text-destructive",
};

/** Passport and visa document row: a travel document, whose it is and whether it is fine for this trip. */
export const PassportVisaDocumentRow = React.forwardRef<HTMLDivElement, PassportVisaDocumentRowProps>(function PassportVisaDocumentRow(
  { className, document = "Passport", holder = "Meera Rao", detail = "Expires 14 Mar 2031", state = "valid", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{document} <span className="text-xs font-normal text-muted-foreground">{holder}</span></p>
        <p className="break-words text-xs tabular-nums text-muted-foreground">{detail}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", TONE[state])}>{LABEL[state]}</span>
    </div>
  );
});
