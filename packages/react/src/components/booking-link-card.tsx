"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { TickIcon } from "../lib/select-shared";

export interface BookingLinkCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "onCopy" | "title"> {
  title?: string;
  /** Public link slug. */
  slug?: string;
  /** Link origin, e.g. "goatcal.com/". */
  origin?: string;
  active?: boolean;
  onActiveChange?: (active: boolean) => void;
  onCopy?: (url: string) => void;
}

/** Booking link settings card: slug, copy link and active toggle. */
export const BookingLinkCard = React.forwardRef<HTMLDivElement, BookingLinkCardProps>(function BookingLinkCard(
  { className, title = "30 minute intro", slug = "bandi/intro-30", origin = "goatcal.com/", active = true, onActiveChange, onCopy, ...props }, ref
) {
  const url = `${origin}${slug}`;
  const [copied, setCopied] = React.useState(false);
  const copy = () => {
    onCopy?.(url);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  };
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <div className="flex items-center justify-between gap-3">
        <p className="min-w-0 truncate text-sm font-semibold text-foreground">{title}</p>
        <button
          type="button"
          role="switch"
          aria-checked={active}
          aria-label={`${title} link active`}
          onClick={() => onActiveChange?.(!active)}
          className={cn(
            "relative h-5 w-9 shrink-0 rounded-full transition-colors duration-150 ease-out motion-reduce:transition-none",
            active ? "bg-primary" : "bg-muted",
            FOCUS_RING
          )}
        >
          <span className={cn("absolute top-0.5 size-4 rounded-full bg-primary-foreground shadow transition-transform duration-150 ease-out motion-reduce:transition-none", active ? "translate-x-4.5" : "translate-x-0.5")} />
        </button>
      </div>
      <div className="mt-3 flex items-center gap-1 rounded-lg border border-border bg-muted/40 px-2.5 py-2">
        <span className="shrink-0 font-mono text-[12px] text-muted-foreground">{origin}</span>
        <span className="min-w-0 flex-1 truncate font-mono text-[12px] font-medium text-foreground">{slug}</span>
        <button type="button" onClick={copy} aria-label={`Copy link ${url}`} className={cn("flex size-7 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:text-foreground", FOCUS_RING)}>
          {copied ? (
            <TickIcon size={12} className="text-success" />
          ) : (
            <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <rect x="9" y="9" width="11" height="11" rx="2" />
              <path d="M5 15V5a1 1 0 0 1 1-1h10" />
            </svg>
          )}
        </button>
      </div>
      <p className="mt-2 text-xs text-muted-foreground">{active ? "Anyone with the link can book." : "Link is off; bookings are paused."}</p>
    </div>
  );
});
