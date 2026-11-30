"use client";
import * as React from "react";
import { cn } from "../lib/utils";

/** Tracks navigator.onLine. Returns true while online. Starts true on the server. */
export function useOnlineStatusWorker(): boolean {
  const [online, setOnline] = React.useState(true);
  React.useEffect(() => {
    setOnline(typeof navigator === "undefined" ? true : navigator.onLine);
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    return () => {
      window.removeEventListener("online", on);
      window.removeEventListener("offline", off);
    };
  }, []);
  return online;
}

export interface OfflineBannerPropsWorker extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** Controlled offline state. When omitted the banner follows the browser's online and offline events. */
  offline?: boolean;
  offlineLabel?: string;
  backOnlineLabel?: string;
  retryLabel?: string;
  onRetry?: () => void;
  /** How long the "back online" message stays, in ms. */
  recoveredMs?: number;
}

/** Banner that appears when the connection drops, offers Retry, and confirms briefly when it returns. */
const OfflineBannerWorker = React.forwardRef<HTMLDivElement, OfflineBannerPropsWorker>(
  ({ offline, offlineLabel = "You are offline. Changes will sync when you reconnect.", backOnlineLabel = "Back online", retryLabel = "Retry", onRetry, recoveredMs = 2500, className, ...props }, ref) => {
    const browserOnline = useOnlineStatusWorker();
    const isOffline = offline ?? !browserOnline;
    const was = React.useRef(isOffline);
    const [recovered, setRecovered] = React.useState(false);
    React.useEffect(() => {
      let t: ReturnType<typeof setTimeout> | undefined;
      if (was.current && !isOffline) {
        setRecovered(true);
        t = setTimeout(() => setRecovered(false), recoveredMs);
      }
      if (isOffline) setRecovered(false);
      was.current = isOffline;
      return () => { if (t) clearTimeout(t); };
    }, [isOffline, recoveredMs]);
    if (!isOffline && !recovered) return null;
    return (
      <div ref={ref} role="status" data-state={isOffline ? "offline" : "online"} className={cn("flex items-center gap-3 px-4 py-2 text-sm", isOffline ? "bg-foreground text-background" : "bg-primary text-primary-foreground", className)} {...props}>
        <span className="flex-1">{isOffline ? offlineLabel : backOnlineLabel}</span>
        {isOffline && onRetry ? <button type="button" onClick={onRetry} className="rounded-md px-2 py-1 font-semibold underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{retryLabel}</button> : null}
      </div>
    );
  }
);
OfflineBannerWorker.displayName = "OfflineBannerWorker";
export { OfflineBannerWorker };
