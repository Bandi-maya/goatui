"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HotelStayStripProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  hotel: string;
  /** e.g. "Hitec City, Hyderabad". */
  area?: string;
  /** e.g. "Dec 12 - 15". */
  dates: string;
  nights?: number;
  checkIn?: string;
  checkOut?: string;
  href?: string;
}

const IconBed = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M3 18v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6" />
    <path d="M3 18h18M3 21v-3m18 3v-3M6 10V7a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v3" />
  </svg>
);

/** Hotel stay strip: name, dates and check-in/out facts in one row. */
const HotelStayStrip = React.forwardRef<HTMLElement, HotelStayStripProps>(
  ({ className, "aria-label": ariaLabel, hotel, area, dates, nights, checkIn, checkOut, href, ...props }, ref) => {
    const inner = (
      <div className="flex items-center gap-3 px-4 py-3 sm:px-6">
        <span aria-hidden className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <IconBed />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-foreground">{hotel}</p>
          {area && <p className="truncate text-xs text-muted-foreground">{area}</p>}
        </div>
        <div className="shrink-0 text-right text-xs text-muted-foreground">
          <p className="tabular-nums text-foreground">{dates}</p>
          <p className="tabular-nums">
            {nights !== undefined && `${nights} night${nights === 1 ? "" : "s"}`}
            {nights !== undefined && (checkIn || checkOut) ? " · " : ""}
            {checkIn && `in ${checkIn}`}
            {checkIn && checkOut ? " / " : ""}
            {checkOut && `out ${checkOut}`}
          </p>
        </div>
      </div>
    );
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full border-b border-border", className)} {...props}>
        {href ? (
          <a href={href} className="block transition-colors hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            {inner}
          </a>
        ) : (
          inner
        )}
      </section>
    );
  }
);
HotelStayStrip.displayName = "HotelStayStrip";

export { HotelStayStrip };
