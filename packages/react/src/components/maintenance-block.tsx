"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { StWrench } from "./states-shared";

export interface MaintenanceBlockProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  description?: string;
  /** Human-readable expected back-online time. */
  eta?: string;
  statusHref?: string;
  statusLabel?: string;
}

const MaintenanceBlock = React.forwardRef<HTMLDivElement, MaintenanceBlockProps>(
  (
    {
      title = "Scheduled maintenance",
      description = "We are making things better. Everything will be back shortly.",
      eta = "Back by 03:00 IST",
      statusHref,
      statusLabel = "Status page",
      className,
      ...props
    },
    ref,
  ) => (
    <div
      ref={ref}
      role="alert"
      className={cn("flex flex-col items-center rounded-xl border border-border bg-card px-6 py-12 text-center", className)}
      {...props}
    >
      <span className="rounded-full bg-muted p-3 text-muted-foreground"><StWrench width={22} height={22} /></span>
      <h2 className="mt-4 text-sm font-semibold text-foreground">{title}</h2>
      <p className="mt-1 max-w-sm text-xs text-muted-foreground">{description}</p>
      {eta ? (
        <p className="mt-3 rounded-full bg-muted px-3 py-1 text-[11px] font-medium text-muted-foreground">{eta}</p>
      ) : null}
      {statusHref ? (
        <a href={statusHref} className="mt-4 text-xs font-medium text-foreground underline underline-offset-4 hover:opacity-80">
          {statusLabel}
        </a>
      ) : null}
    </div>
  ),
);
MaintenanceBlock.displayName = "MaintenanceBlock";
export { MaintenanceBlock };
