"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { StRefresh, StWifiOff } from "./states-shared";

export interface OfflineBannerProps extends React.HTMLAttributes<HTMLDivElement> {
  message?: string;
  retryLabel?: string;
  onRetry?: () => void;
  /** External retry-in-progress flag; the banner also manages it internally. */
  retrying?: boolean;
}

const OfflineBanner = React.forwardRef<HTMLDivElement, OfflineBannerProps>(
  (
    { message = "You are offline. Changes will sync when the connection returns.", retryLabel = "Retry", onRetry, retrying, className, ...props },
    ref,
  ) => {
    const [innerRetrying, setInnerRetrying] = React.useState(false);
    const busy = retrying ?? innerRetrying;

    const handleRetry = () => {
      if (retrying === undefined) setInnerRetrying(true);
      onRetry?.();
      if (retrying === undefined && typeof window !== "undefined") {
        window.setTimeout(() => setInnerRetrying(false), 1500);
      }
    };

    return (
      <div
        ref={ref}
        role="alert"
        className={cn(
          "flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-2.5 text-card-foreground shadow-sm",
          className,
        )}
        {...props}
      >
        <span className="shrink-0 text-muted-foreground"><StWifiOff /></span>
        <p className="min-w-0 flex-1 text-xs text-foreground">{message}</p>
        {onRetry ? (
          <button
            type="button"
            onClick={handleRetry}
            disabled={busy}
            className="flex shrink-0 items-center gap-1.5 rounded-md border border-border px-2.5 py-1 text-xs font-medium text-foreground hover:bg-accent disabled:opacity-50"
          >
            <StRefresh width={12} height={12} className={busy ? "animate-spin" : undefined} />
            {busy ? "Retrying..." : retryLabel}
          </button>
        ) : null}
      </div>
    );
  },
);
OfflineBanner.displayName = "OfflineBanner";
export { OfflineBanner };
