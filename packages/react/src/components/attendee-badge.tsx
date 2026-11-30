"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AttendeeBadgeProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  name: string;
  role?: string;
  company?: string;
  /** QR or barcode slot rendered at the bottom. */
  qr?: React.ReactNode;
  /** Event wordmark or label at the top. */
  eventLabel?: string;
  /** Coloured accent bar class, e.g. a track colour. */
  accentClassName?: string;
}

/** Attendee badge preview: lanyard slot, event bar, name, role and a QR slot. */
const AttendeeBadge = React.forwardRef<HTMLElement, AttendeeBadgeProps>(
  ({ className, "aria-label": ariaLabel, name, role, company, qr, eventLabel, accentClassName, ...props }, ref) => (
    <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
      <div className="mx-auto max-w-xs px-4 py-10 sm:px-6">
        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          <div className={cn("h-2", accentClassName ?? "bg-primary")} aria-hidden />
          <div className="p-5 text-center">
            <span aria-hidden className="mx-auto block h-2 w-14 rounded-full bg-muted" />
            {eventLabel && <p className="mt-4 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">{eventLabel}</p>}
            <p className="mt-2 text-xl font-semibold tracking-tight text-foreground">{name}</p>
            {role && <p className="mt-0.5 text-sm text-muted-foreground">{role}</p>}
            {company && <p className="text-xs text-muted-foreground">{company}</p>}
            <div className="mx-auto mt-4 grid size-28 place-items-center rounded-xl border border-border bg-muted/40">
              {qr ?? <span className="text-[10px] text-muted-foreground">QR</span>}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
);
AttendeeBadge.displayName = "AttendeeBadge";

export { AttendeeBadge };
