"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "../lib/utils";
import { springSnappy, type LoaderBaseProps } from "../lib/loader-utils";

export type ConnectionState = "online" | "offline" | "reconnecting";

export interface ConnectionBannerProps extends Omit<LoaderBaseProps, "children"> {
  state: ConnectionState;
  onRetry?: () => void;
}

/** Banner for network state. Hidden when online. Reconnecting shows a pulsing dot. */
export const ConnectionBanner = React.forwardRef<HTMLDivElement, ConnectionBannerProps>(
  ({ state, onRetry, className, label, ...props }, ref) => (
    <div ref={ref} className={cn("box-border w-full max-w-md", className)} {...props}>
      <AnimatePresence initial={false} mode="wait">
        {state !== "online" && (
          <motion.div
            key={state}
            role="status"
            aria-label={label}
            className={cn("box-border flex items-center gap-3 rounded-lg border px-3 py-2 text-sm text-foreground", state === "offline" ? "border-destructive/30 bg-destructive/10" : "border-warning/30 bg-warning/10")}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={springSnappy}
          >
            <span aria-hidden="true" className={cn("h-2 w-2 shrink-0 rounded-full", state === "offline" ? "bg-destructive" : "animate-pulse bg-warning motion-reduce:animate-none")} />
            <span className="min-w-0 flex-1">{state === "offline" ? "You're offline. Changes are saved on this device." : "Reconnecting..."}</span>
            {state === "offline" && onRetry && (
              <button type="button" onClick={onRetry} className="appearance-none border-0 bg-transparent p-0 text-xs font-semibold text-destructive hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                Retry
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  ),
);
ConnectionBanner.displayName = "ConnectionBanner";
