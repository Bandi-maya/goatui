"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TitleTileProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  title: string;
  /** Meta line, e.g. "S2:E4 · 42 min left". */
  meta?: string;
  /** 0-100 watched percentage; bar hidden when undefined. */
  progress?: number;
  /** Poster art slot. */
  poster?: React.ReactNode;
  href?: string;
  onSelect?: () => void;
}

/** Title tile: 2:3 poster with a watched-progress bar under it. */
const TitleTile = React.forwardRef<HTMLElement, TitleTileProps>(
  ({ className, "aria-label": ariaLabel, title, meta, progress, poster, href, onSelect, ...props }, ref) => {
    const inner = (
      <>
        <span className="flex aspect-[2/3] w-full items-center justify-center overflow-hidden rounded-xl border border-border bg-muted text-sm text-muted-foreground">
          {poster ?? title.slice(0, 1)}
        </span>
        <span className="mt-1.5 block truncate text-sm font-medium text-foreground">{title}</span>
        {meta && <span className="block truncate text-xs text-muted-foreground">{meta}</span>}
        {progress !== undefined && (
          <span
            role="progressbar"
            aria-label={`${title}, ${Math.round(progress)} percent watched`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress)}
            className="mt-1 block h-1 overflow-hidden rounded-full bg-muted"
          >
            <span className="block h-full rounded-full bg-primary" style={{ width: `${Math.max(0, Math.min(100, progress))}%` }} />
          </span>
        )}
      </>
    );
    const cls = "block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xl";
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto w-36 px-4 py-8 sm:w-40 sm:px-6">
          {href ? (
            <a href={href} onClick={onSelect} className={cls}>
              {inner}
            </a>
          ) : onSelect ? (
            <button type="button" onClick={onSelect} className={cls}>
              {inner}
            </button>
          ) : (
            inner
          )}
        </div>
      </section>
    );
  }
);
TitleTile.displayName = "TitleTile";

export { TitleTile };
