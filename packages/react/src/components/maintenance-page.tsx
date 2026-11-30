"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MaintenancePageProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: string;
  message?: string;
  /** e.g. "Back in about 30 minutes" */
  eta?: string;
}

/** Maintenance / downtime page, sibling of ComingSoonPage. */
export const MaintenancePage = React.forwardRef<HTMLDivElement, MaintenancePageProps>(function MaintenancePage(
  { className, title = "We'll be back soon", message = "We're performing scheduled maintenance. Thanks for your patience.", eta, ...props }, ref
) {
  return (
    <div ref={ref} role="status" className={cn("flex min-h-[420px] w-full flex-col items-center justify-center px-6 text-center", className)} {...props}>
      <span className="flex size-16 items-center justify-center rounded-2xl bg-warning/10 text-warning" aria-hidden>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-8">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </svg>
      </span>
      <h1 className="mt-4 text-xl font-semibold text-foreground">{title}</h1>
      <p className="mt-2 max-w-sm text-sm text-muted-foreground">{message}</p>
      {eta && <p className="mt-4 rounded-full border border-border px-4 py-1.5 text-xs font-semibold text-muted-foreground">{eta}</p>}
    </div>
  );
});
