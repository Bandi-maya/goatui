"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TicketStub {
  /** Thumb photo. */
  src: string;
  /** Route or code line, e.g. "BLR > NRT". */
  route?: string;
  /** Event name. */
  event: string;
  /** Date line, e.g. "14 Jan". */
  date?: string;
  /** Seat or pass line. */
  seat?: string;
}

export interface TicketStubGalleryProps extends React.HTMLAttributes<HTMLElement> {
  /** Stubs to list. */
  stubs: readonly TicketStub[];
  /** Header title, e.g. "Booked and looking forward". */
  title?: string;
  /** Header subtitle; defaults to "<n> stubs". */
  subtitle?: string;
}

/** Event stubs with photo thumbs. */
const TicketStubGallery = React.forwardRef<HTMLElement, TicketStubGalleryProps>(
  ({ stubs, title, subtitle, className, ...props }, ref) => {
    return (
      <section
        ref={ref}
        className={cn("w-full max-w-xl select-none", className)}
        role="region"
        aria-roledescription="gallery"
        aria-label={props["aria-label"] ?? "Ticket stub gallery"}
        {...props}
      >
        {title || subtitle !== "" ? (
          <div className="mb-3">
            {title ? <h3 className="text-sm font-bold text-foreground">{title}</h3> : null}
            <p className="mt-0.5 text-[11px] text-muted-foreground">{subtitle ?? `${stubs.length} stubs`}</p>
          </div>
        ) : null}
        <div className="flex flex-col gap-2.5">
          {stubs.map((t) => (
            <article
              key={t.event}
              className="flex items-stretch overflow-hidden rounded-md border border-border bg-card shadow-sm"
            >
              <img src={t.src} alt={t.event} loading="lazy" className="w-20 shrink-0 object-cover sm:w-24" />
              <div className="min-w-0 flex-1 border-l border-dashed border-border p-3">
                <div className="flex items-center justify-between gap-2">
                  {t.route ? (
                    <span className="font-mono text-[10px] font-bold tracking-wide text-primary">{t.route}</span>
                  ) : (
                    <span />
                  )}
                  {t.date ? (
                    <span className="shrink-0 text-[10px] font-semibold tabular-nums text-muted-foreground">{t.date}</span>
                  ) : null}
                </div>
                <p className="mt-1 truncate text-xs font-bold text-foreground">{t.event}</p>
                {t.seat ? <p className="mt-0.5 text-[10px] text-muted-foreground">{t.seat}</p> : null}
              </div>
            </article>
          ))}
        </div>
      </section>
    );
  }
);
TicketStubGallery.displayName = "TicketStubGallery";

export { TicketStubGallery };
