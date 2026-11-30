"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ThankYouCertificateRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Donor name. */
  donor: string;
  /** Donations the certificate recognises. */
  donations: number;
  /** Issue date text. */
  issued: string;
  /** Whether the certificate file is ready. */
  ready: boolean;
  /** Called when Download certificate is pressed, shown while ready. */
  onDownload?: () => void;
}

/** A thank you certificate row. Donor, the donations it recognises, the issue date, a state in words (Ready to download, Being prepared) with a tick while ready, and a Download certificate button. The parent supplies the file. */
const ThankYouCertificateRow = React.forwardRef<HTMLDivElement, ThankYouCertificateRowProps>(({ donor, donations, issued, ready, onDownload, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 bg-card p-3", ready ? "border-success" : "border-dashed border-border", className)} {...props}>
    <div className="min-w-[10rem] flex-1"><p className="break-words text-sm font-semibold text-foreground">Thank you, {donor}</p><p className="text-xs text-muted-foreground">For {donations} {donations === 1 ? "donation" : "donations"}, issued {issued}</p><p role="status" className="mt-0.5 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{ready && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{ready ? "Ready to download" : "Being prepared"}</p></div>
    {ready && <button type="button" onClick={onDownload} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">Download certificate</button>}
  </div>
));
ThankYouCertificateRow.displayName = "ThankYouCertificateRow";

export { ThankYouCertificateRow };
