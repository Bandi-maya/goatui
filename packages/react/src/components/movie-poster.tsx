"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useTilt } from "../lib/card-motion";

export interface MoviePosterProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  title: string;
  credit?: string;
  rating?: string;
  details?: string;
  saved?: boolean;
  defaultSaved?: boolean;
  onSavedChange?: (saved: boolean) => void;
}

/** A poster that tilts with the pointer and has a watchlist toggle. */
const MoviePoster = React.forwardRef<HTMLDivElement, MoviePosterProps>(
  ({ title, credit, rating, details, saved, defaultSaved = false, onSavedChange, className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultSaved);
    const on = saved ?? inner;
    const tilt = useTilt(12, 1.02);
    return (
      <div ref={ref} className={cn("flex w-full max-w-[260px] flex-col gap-3", className)} {...props}>
        <div {...tilt.handlers}>
          <div className="relative flex aspect-[2/3] flex-col justify-end overflow-hidden rounded-xl border border-border bg-primary text-primary-foreground shadow-xl" style={tilt.tiltStyle}>
            <i aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-foreground/30" />
            <div className="relative p-5">
              {credit ? <span className="text-[10px] uppercase tracking-[0.16em] opacity-80">{credit}</span> : null}
              <h3 className="text-2xl font-extrabold leading-tight">{title}</h3>
            </div>
            <i aria-hidden="true" className="pointer-events-none absolute inset-0 mix-blend-soft-light" style={tilt.glareStyle} />
          </div>
        </div>
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          {rating ? <span className="font-semibold text-foreground">{rating}</span> : <span />}
          <span>{details}</span>
        </div>
        <button
          type="button"
          aria-pressed={on}
          onClick={() => {
            if (saved === undefined) setInner(!on);
            onSavedChange?.(!on);
          }}
          className={cn(
            "min-h-11 rounded-full border px-4 text-sm font-semibold transition-transform active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
            on ? "border-transparent bg-primary text-primary-foreground" : "border-border"
          )}
        >
          {on ? "In watchlist" : "Add to watchlist"}
        </button>
      </div>
    );
  }
);
MoviePoster.displayName = "MoviePoster";

export { MoviePoster };
