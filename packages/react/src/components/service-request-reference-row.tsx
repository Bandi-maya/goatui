"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon, FileIcon } from "../lib/icons";

/** The reference for a council case, ready to quote on the phone. */
export interface ServiceRequestReferenceRowProps extends React.HTMLAttributes<HTMLDivElement> {
  reference?: string;
  service?: string;
  openedAt?: string;
  expectedBy?: string;
}

export const ServiceRequestReferenceRow = React.forwardRef<HTMLDivElement, ServiceRequestReferenceRowProps>(
  function ServiceRequestReferenceRow(
    {
      className,
      reference = "ENV-2026-08417",
      service = "Envoy environmental services",
      openedAt = "18 November",
      expectedBy = "within 10 working days",
      ...props
    },
    ref
  ) {
    const [copied, setCopied] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Your reference</p>
        <div className="mt-2 flex items-center justify-between gap-2 rounded-md bg-muted px-3 py-2">
          <span className="font-mono text-sm font-semibold tabular-nums text-foreground">{reference}</span>
          <button
            type="button"
            onClick={() => setCopied(true)}
            className="flex items-center gap-1 rounded-md bg-card px-2 py-1 text-xs font-medium text-foreground transition-colors hover:bg-muted active:scale-[0.97] motion-reduce:transition-none"
          >
            {copied ? <CheckIcon className="h-3.5 w-3.5 text-success" aria-hidden /> : <FileIcon className="h-3.5 w-3.5" aria-hidden />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
        <dl className="mt-2 space-y-1 text-xs">
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Team</dt>
            <dd className="text-foreground">{service}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Opened</dt>
            <dd className="tabular-nums text-foreground">{openedAt}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Answer due</dt>
            <dd className="text-foreground">{expectedBy}</dd>
          </div>
        </dl>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {copied ? "Reference copied. Quote it when you call or write." : "Quote this reference when you call the council."}
        </p>
      </div>
    );
  }
);

export default ServiceRequestReferenceRow;
