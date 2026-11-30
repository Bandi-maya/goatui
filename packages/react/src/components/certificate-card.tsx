"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CertificateCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  course: string;
  recipient: string;
  /** Issue date line, e.g. "Issued Nov 2026". */
  issued?: string;
  /** Credential ID line. */
  credentialId?: string;
  onDownload?: () => void;
  downloadLabel?: string;
}

/** Certificate preview card: framed credential with a download action. */
const CertificateCard = React.forwardRef<HTMLElement, CertificateCardProps>(
  ({ className, "aria-label": ariaLabel, course, recipient, issued, credentialId, onDownload, downloadLabel = "Download PDF", ...props }, ref) => (
    <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
      <div className="mx-auto max-w-md px-4 py-10 sm:px-6">
        <div className="rounded-2xl border border-border bg-card p-3">
          <div className="rounded-xl border-2 border-primary/30 px-5 py-8 text-center">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">Certificate of completion</p>
            <p className="mt-3 text-lg font-semibold tracking-tight text-foreground">{recipient}</p>
            <p className="mt-1 text-sm text-muted-foreground">completed</p>
            <p className="mt-1 text-base font-medium text-foreground">{course}</p>
            {issued && <p className="mt-3 text-xs tabular-nums text-muted-foreground">{issued}</p>}
            {credentialId && <p className="mt-1 text-[10px] tabular-nums text-muted-foreground">Credential {credentialId}</p>}
          </div>
          {onDownload && (
            <button
              type="button"
              onClick={onDownload}
              className="mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-primary text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {downloadLabel}
            </button>
          )}
        </div>
      </div>
    </section>
  )
);
CertificateCard.displayName = "CertificateCard";

export { CertificateCard };
