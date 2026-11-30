"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CrosshairIcon, PinIcon } from "../lib/geo";

export interface LocationValue { label: string; address?: string }

export interface LocationPickerCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: string;
  value?: LocationValue | null;
  /** Opens your search or map. */
  onChangeClick?: () => void;
  /** Asks the browser for the current place. */
  onUseCurrent?: () => void;
  /** Shows a busy state on Use my location. */
  locating?: boolean;
  /** Message such as "Location is blocked in this browser." */
  error?: string;
  /** Replaces the drawn preview, for your own map. */
  preview?: React.ReactNode;
  emptyText?: string;
}

/** Card that shows the chosen place with Change and Use my location. The preview is a drawn grid with a pin (no map library); pass preview to show your own map. */
export function LocationPickerCard({ title = "Location", value, onChangeClick, onUseCurrent, locating = false, error, preview, emptyText = "No location chosen", className, ...props }: LocationPickerCardProps) {
  const titleId = React.useId();
  return (
    <div role="group" aria-labelledby={titleId} className={cn("overflow-hidden rounded-xl border border-border bg-card text-card-foreground", className)} {...props}>
      {preview ?? (
        <div aria-hidden className="relative flex h-28 items-center justify-center bg-muted text-primary" style={{ backgroundImage: "linear-gradient(to right, var(--border, rgba(128,128,128,.3)) 1px, transparent 1px), linear-gradient(to bottom, var(--border, rgba(128,128,128,.3)) 1px, transparent 1px)", backgroundSize: "28px 28px" }}>
          <PinIcon width={32} height={32} />
        </div>
      )}
      <div className="space-y-3 p-4">
        <div>
          <p id={titleId} className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{title}</p>
          {value ? (
            <>
              <p className="font-medium">{value.label}</p>
              {value.address && <p className="text-sm text-muted-foreground">{value.address}</p>}
            </>
          ) : <p className="text-sm text-muted-foreground">{emptyText}</p>}
        </div>
        {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        <div className="flex flex-wrap gap-2">
          {onChangeClick && <button type="button" onClick={onChangeClick} className="inline-flex min-h-11 items-center rounded-lg border border-border bg-background px-4 text-sm font-medium hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring">{value ? "Change" : "Choose"}</button>}
          {onUseCurrent && (
            <button type="button" onClick={onUseCurrent} disabled={locating} aria-busy={locating || undefined} className="inline-flex min-h-11 items-center gap-2 rounded-lg px-4 text-sm font-medium text-primary hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring disabled:opacity-60">
              <CrosshairIcon className={cn(locating && "animate-pulse motion-reduce:animate-none")} />{locating ? "Locating..." : "Use my location"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
