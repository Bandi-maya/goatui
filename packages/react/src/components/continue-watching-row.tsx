"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { IconCross } from "../lib/sections";

export interface ContinueWatchingRowProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  title: string;
  /** e.g. "S2:E4 The Crossing". */
  episode?: string;
  /** e.g. "18 min left". */
  remaining?: string;
  /** 0-100 watched. */
  progress: number;
  onResume?: () => void;
  onRemove?: () => void;
}

const IconPlay = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M7 4.5v15l13-7.5z" />
  </svg>
);

/** Continue watching row: resume action, progress bar and a remove-from-row button. */
const ContinueWatchingRow = React.forwardRef<HTMLElement, ContinueWatchingRowProps>(
  ({ className, "aria-label": ariaLabel, title, episode, remaining, progress, onResume, onRemove, ...props }, ref) => {
    const p = Math.max(0, Math.min(100, progress));
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full border-b border-border", className)} {...props}>
        <div className="mx-auto flex max-w-2xl items-center gap-3 px-4 py-3 sm:px-6">
          <button
            type="button"
            aria-label={`Resume ${title}`}
            onClick={onResume}
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <IconPlay size={16} />
          </button>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-foreground">{title}</p>
            <p className="truncate text-xs text-muted-foreground">
              {episode}
              {episode && remaining ? " · " : ""}
              {remaining}
            </p>
            <span
              role="progressbar"
              aria-label={`${title}, ${Math.round(p)} percent watched`}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(p)}
              className="mt-1.5 block h-1 max-w-48 overflow-hidden rounded-full bg-muted"
            >
              <span className="block h-full rounded-full bg-primary" style={{ width: `${p}%` }} />
            </span>
          </div>
          {onRemove && (
            <button
              type="button"
              aria-label={`Remove ${title} from continue watching`}
              onClick={onRemove}
              className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <IconCross size={14} />
            </button>
          )}
        </div>
      </section>
    );
  }
);
ContinueWatchingRow.displayName = "ContinueWatchingRow";

export { ContinueWatchingRow };
