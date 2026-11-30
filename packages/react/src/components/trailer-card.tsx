"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TrailerCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  title: string;
  /** e.g. "Trailer · 1:48". */
  meta?: string;
  /** Video or poster slot; autoplay handled by the caller's media. */
  media?: React.ReactNode;
  muted?: boolean;
  defaultMuted?: boolean;
  onMutedChange?: (muted: boolean) => void;
}

const IconVolume = ({ muted, size = 16 }: { muted: boolean; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor" stroke="none" />
    {muted ? <path d="m16 9 5 5m0-5-5 5" /> : <path d="M15.5 8.5a5 5 0 0 1 0 7M18 6a9 9 0 0 1 0 12" />}
  </svg>
);

/** Trailer autoplay card: media slot with a mute toggle pinned to the corner. */
const TrailerCard = React.forwardRef<HTMLElement, TrailerCardProps>(
  ({ className, "aria-label": ariaLabel, title, meta, media, muted, defaultMuted = true, onMutedChange, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultMuted);
    const isMuted = muted ?? inner;
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-md px-4 py-8 sm:px-6">
          <div className="overflow-hidden rounded-2xl border border-border bg-card">
            <div className="relative">
              <div className="flex aspect-video w-full items-center justify-center bg-muted text-sm text-muted-foreground" aria-hidden={!media}>
                {media ?? "Trailer"}
              </div>
              <button
                type="button"
                aria-pressed={!isMuted}
                aria-label={isMuted ? "Unmute trailer" : "Mute trailer"}
                onClick={() => {
                  if (muted === undefined) setInner(!isMuted);
                  onMutedChange?.(!isMuted);
                }}
                className="absolute bottom-3 right-3 inline-flex size-11 items-center justify-center rounded-full bg-background/80 text-foreground transition-colors hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <IconVolume muted={isMuted} />
              </button>
            </div>
            <div className="px-4 py-3">
              <p className="truncate text-sm font-semibold text-foreground">{title}</p>
              {meta && <p className="truncate text-xs text-muted-foreground">{meta}</p>}
            </div>
          </div>
        </div>
      </section>
    );
  }
);
TrailerCard.displayName = "TrailerCard";

export { TrailerCard };
