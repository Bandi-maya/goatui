"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface InvoiceDownloadRowPropsHx extends Omit<LoaderBaseProps, "children" | "onChange" | "title"> {
  /** For example "Invoice INV-20418". */
  name: string;
  /** For example "PDF, 84 KB, Dec 3". */
  meta: string;
  /** Download URL. Renders a link when set. */
  href?: string;
  onDownload?: () => void;
  /** Invoice is not ready yet. */
  pending?: boolean;
  pendingText?: string;
}

/** File style row for an invoice with a download action, or a pending note. */
export const InvoiceDownloadRowHx = React.forwardRef<HTMLDivElement, InvoiceDownloadRowPropsHx>(({ name, meta, href, onDownload, pending, pendingText = "Available after delivery", className, label, ...props }, ref) => {
  const btn = "inline-flex h-8 shrink-0 items-center rounded-md border border-border bg-transparent px-3 text-xs font-semibold text-foreground no-underline hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-md items-center gap-3 rounded-xl border border-border bg-card p-3", className)} {...props}>
      <svg aria-hidden viewBox="0 0 24 24" className="h-8 w-8 shrink-0 text-muted-foreground" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 3h8l4 4v14H6V3Z" /><path d="M14 3v4h4" /><path d="M9 13h6M9 17h6" /></svg>
      <div className="grid min-w-0 flex-1"><span className="truncate text-sm font-semibold text-foreground">{name}</span><span className="truncate text-xs text-muted-foreground">{pending ? pendingText : meta}</span></div>
      {!pending && (href ? <a href={href} download aria-label={label ?? `Download ${name}`} onClick={onDownload} className={btn}>Download</a> : onDownload && <button type="button" aria-label={label ?? `Download ${name}`} onClick={onDownload} className={cn(btn, "appearance-none")}>Download</button>)}
    </div>
  );
});
InvoiceDownloadRowHx.displayName = "InvoiceDownloadRowHx";
