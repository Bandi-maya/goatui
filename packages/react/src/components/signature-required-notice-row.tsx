"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SignatureRequiredNoticeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  message?: string;
  idRequired?: boolean;
}

/** Signature required notice row: tells the recipient someone must sign, and whether ID is checked. */
export const SignatureRequiredNoticeRow = React.forwardRef<HTMLDivElement, SignatureRequiredNoticeRowProps>(function SignatureRequiredNoticeRow(
  { className, message = "An adult must be home to sign for this parcel.", idRequired = true, ...props }, ref
) {
  return (
    <div ref={ref} role="note" className={cn("flex w-full items-start gap-3 rounded-md border border-warning/40 bg-warning/10 px-3 py-2.5", className)} {...props}>
      <span aria-hidden="true" className="mt-0.5 shrink-0 text-sm font-bold text-warning">!</span>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">Signature required</p>
        <p className="break-words text-xs text-muted-foreground">{message}{idRequired ? " Photo ID will be checked." : ""}</p>
      </div>
    </div>
  );
});
