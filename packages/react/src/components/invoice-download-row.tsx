"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { DownloadIcon, FileIcon } from "../lib/icons";

export interface InvoiceFile {
  id: string;
  label: string;
  date: string;
  size: string;
  format?: string;
}

export interface InvoiceDownloadRowProps extends React.HTMLAttributes<HTMLDivElement> {
  invoice?: InvoiceFile;
  onDownload?: (id: InvoiceFile["id"]) => void;
}

const DEFAULT_INVOICE: InvoiceFile = {
  id: "inv-1184",
  label: "INV-2026-1184",
  date: "1 Nov 2026",
  size: "84 KB",
  format: "PDF",
};

const InvoiceDownloadRow = React.forwardRef<HTMLDivElement, InvoiceDownloadRowProps>(
  ({ className, invoice = DEFAULT_INVOICE, onDownload, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "flex w-full max-w-full items-center gap-3 rounded-md border border-border bg-card p-3",
        "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
        className
      )}
      {...props}
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
        <FileIcon className="h-4 w-4" aria-hidden />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate font-mono text-sm text-foreground">{invoice.label}</span>
        <span className="block text-[11px] tabular-nums text-muted-foreground">
          {invoice.date} · {invoice.format ?? "PDF"} · {invoice.size}
        </span>
      </span>
      <button
        type="button"
        onClick={() => onDownload?.(invoice.id)}
        className="inline-flex shrink-0 items-center gap-1 rounded-md border border-border px-2.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted"
      >
        <DownloadIcon className="h-3.5 w-3.5" aria-hidden />
        Download
      </button>
    </div>
  )
);
InvoiceDownloadRow.displayName = "InvoiceDownloadRow";

export { InvoiceDownloadRow };
