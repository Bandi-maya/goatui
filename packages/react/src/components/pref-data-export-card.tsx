import * as React from "react";
import { cn } from "../lib/utils";

export type PrefExportStatus = "idle" | "pending" | "ready" | "failed";
export interface PrefDataExportCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  status: PrefExportStatus;
  onRequest?: () => void;
  downloadHref?: string;
  /** Display text such as "Requested Nov 29". */
  note?: string;
  title?: string;
}

const COPY: Record<PrefExportStatus, string> = {
  idle: "Get a copy of your data as a ZIP file. It can take a while to prepare.",
  pending: "We are preparing your export. You can leave this page. We will email you when it is ready.",
  ready: "Your export is ready.",
  failed: "The export failed. Try again.",
};

/** Data export request. Pending disables the button so it cannot be requested twice. Ready shows a download link. */
const PrefDataExportCard = React.forwardRef<HTMLElement, PrefDataExportCardProps>(({ status, onRequest, downloadHref, note, title = "Export your data", className, ...props }, ref) => (
  <section ref={ref} className={cn("grid max-w-md gap-3 rounded-xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
    <h3 className="text-sm font-semibold">{title}</h3>
    <p role={status === "failed" ? "alert" : "status"} className="text-sm text-muted-foreground">{COPY[status]}</p>
    {note && <p className="text-xs text-muted-foreground">{note}</p>}
    <div className="flex gap-2">
      {status === "ready" && downloadHref && <a href={downloadHref} className="inline-flex min-h-9 items-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Download</a>}
      {onRequest && status !== "ready" && <button type="button" disabled={status === "pending"} onClick={onRequest} className="min-h-9 cursor-pointer rounded-lg border border-border px-4 text-sm font-medium hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50">{status === "failed" ? "Try again" : status === "pending" ? "Requested" : "Request export"}</button>}
    </div>
  </section>
));
PrefDataExportCard.displayName = "PrefDataExportCard";
export { PrefDataExportCard };
