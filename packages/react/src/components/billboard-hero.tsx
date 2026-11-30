"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BillboardHeroProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  title: string;
  /** One-line pitch under the title. */
  tagline?: string;
  /** Meta line, e.g. "2026 · 2 seasons · Drama". */
  meta?: string;
  /** Backdrop art; rendered behind a scrim. */
  backdrop?: React.ReactNode;
  onPlay?: () => void;
  onMoreInfo?: () => void;
  playLabel?: string;
  moreInfoLabel?: string;
}

const IconPlay = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M7 4.5v15l13-7.5z" />
  </svg>
);
const IconInfo = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 11v5M12 8v.01" />
  </svg>
);

/** Streaming billboard hero: backdrop with scrim, title, tagline and play/info actions. */
const BillboardHero = React.forwardRef<HTMLElement, BillboardHeroProps>(
  ({ className, "aria-label": ariaLabel, title, tagline, meta, backdrop, onPlay, onMoreInfo, playLabel = "Play", moreInfoLabel = "More info", ...props }, ref) => (
    <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <div className="relative overflow-hidden rounded-2xl border border-border bg-muted">
          {backdrop && <div className="absolute inset-0" aria-hidden>{backdrop}</div>}
          <div aria-hidden className="absolute inset-0 bg-background/90" />
          <div className="relative flex min-h-56 flex-col justify-end p-5 sm:min-h-72 sm:p-8">
            {meta && <p className="text-xs tabular-nums text-muted-foreground">{meta}</p>}
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">{title}</h2>
            {tagline && <p className="mt-1 max-w-md text-sm text-muted-foreground">{tagline}</p>}
            <div className="mt-4 flex flex-wrap gap-2">
              {onPlay && (
                <button
                  type="button"
                  onClick={onPlay}
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <IconPlay />
                  {playLabel}
                </button>
              )}
              {onMoreInfo && (
                <button
                  type="button"
                  onClick={onMoreInfo}
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-border bg-background/60 px-5 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <IconInfo />
                  {moreInfoLabel}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
);
BillboardHero.displayName = "BillboardHero";

export { BillboardHero };
