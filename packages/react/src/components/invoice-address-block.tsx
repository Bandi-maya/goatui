"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface InvoiceAddressBlockProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title"> {
  name: string;
  /** Company name for the invoice. */
  company?: string;
  lines: string[];
  /** Tax id text, for example "VAT DE123456789". */
  taxId?: string;
  email?: string;
  onEdit?: () => void;
}

/** Billing address as it appears on invoices, with an Edit action. Rendered as an address element. */
export const InvoiceAddressBlock = React.forwardRef<HTMLDivElement, InvoiceAddressBlockProps>(({ name, company, lines, taxId, email, onEdit, className, label, ...props }, ref) => (
  <section ref={ref} aria-label={label ?? "Invoice address"} className={cn("box-border flex w-full max-w-sm items-start justify-between gap-3 rounded-xl border border-border bg-card p-4", className)} {...props}>
    <address className="m-0 grid gap-0.5 text-sm not-italic text-foreground">
      <span className="text-xs font-medium text-muted-foreground">Invoice address</span>
      <span className="font-semibold">{company ?? name}</span>
      {company && <span>{name}</span>}
      {lines.map((l) => <span key={l} className="text-muted-foreground">{l}</span>)}
      {email && <span className="text-muted-foreground">{email}</span>}
      {taxId && <span className="mt-1 font-mono text-xs text-muted-foreground">{taxId}</span>}
    </address>
    {onEdit && <button type="button" onClick={onEdit} aria-label="Edit invoice address" className="h-8 shrink-0 appearance-none rounded-md border border-border bg-transparent px-3 text-xs font-semibold text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Edit</button>}
  </section>
));
InvoiceAddressBlock.displayName = "InvoiceAddressBlock";
