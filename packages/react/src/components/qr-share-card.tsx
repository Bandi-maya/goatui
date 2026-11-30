"use client";

import * as React from "react";
import { QrCodeBlock } from "../lib/qr";
import { cn } from "../lib/utils";

export interface QRShareCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange"> {
  title?: string;
  /** The link to encode and show, e.g. "example.app/invite/kt8f2". */
  link: string;
  hint?: string;
  copyLabel?: string;
  copiedLabel?: string;
  onCopy?: () => void;
}

/** A share card with a QR-style code and a copyable link. */
const QRShareCard = React.forwardRef<HTMLDivElement, QRShareCardProps>(
  ({ title = "Share", link, hint = "Scan to join, or share the link", copyLabel = "Copy", copiedLabel = "Copied", onCopy, className, ...props }, ref) => {
    const [copied, setCopied] = React.useState(false);
    const copy = async () => {
      try {
        await navigator.clipboard.writeText(link.startsWith("http") ? link : "https://" + link);
      } catch {
        /* clipboard may be blocked */
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 1300);
      onCopy?.();
    };
    return (
      <div ref={ref} className={cn("flex w-full max-w-xs flex-col items-center rounded-xl border border-border bg-card p-4 text-center shadow-sm", className)} {...props}>
        <h3 className="self-start text-sm font-bold text-foreground">{title}</h3>
        <div className="mt-3 rounded-lg border border-border p-2" role="img" aria-label={"QR code for " + link}>
          <QrCodeBlock value={link} size={120} />
        </div>
        <p className="mt-2 text-[11px] text-muted-foreground">{hint}</p>
        <div className="mt-2 flex w-full items-center gap-1.5">
          <span className="flex h-11 min-w-0 flex-1 items-center gap-1.5 truncate rounded-md border border-border bg-muted/40 px-2.5 text-[11px] text-foreground">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0 text-muted-foreground"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" /><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" /></svg>
            <span className="truncate">{link}</span>
          </span>
          <button
            type="button"
            onClick={copy}
            className={cn(
              "flex h-11 shrink-0 items-center gap-1 rounded-md border px-2.5 text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              copied ? "border-primary bg-primary/10 text-primary" : "border-border text-foreground hover:bg-muted"
            )}
          >
            {copied && (
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
            )}
            {copied ? copiedLabel : copyLabel}
          </button>
        </div>
      </div>
    );
  }
);
QRShareCard.displayName = "QRShareCard";

export { QRShareCard };
