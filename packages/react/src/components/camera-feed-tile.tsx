"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { Button } from "./button";
import { CameraIcon, WifiOffIcon } from "../lib/icons";

export type CameraStatus = "live" | "offline";

export interface CameraFeedTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onDrag" | "onDragStart" | "onDragEnd" | "onDragOver" | "onAnimationStart" | "onAnimationEnd"> {
  name?: string;
  status?: CameraStatus;
  detailLabel?: string;
  onRetry?: () => void;
}

const CameraFeedTile = React.forwardRef<HTMLDivElement, CameraFeedTileProps>(
  ({ name = "Front porch", status = "live", detailLabel = "1080p - 2:14 PM", onRetry, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const live = status === "live";

    return (
      <div
        ref={ref}
        className={cn("w-full max-w-[280px] overflow-hidden rounded-2xl border border-border bg-card shadow-sm", className)}
        {...props}
      >
        <div className="relative flex aspect-video items-center justify-center bg-muted">
          {live ? (
            <>
              <CameraIcon className="h-8 w-8 text-muted-foreground/40" />
              <span className="absolute left-2 top-2 flex items-center gap-1.5 rounded-full bg-card/90 px-2 py-0.5 text-[10px] font-semibold text-destructive">
                <motion.span
                  className="h-1.5 w-1.5 rounded-full bg-destructive"
                  animate={reduce ? undefined : { opacity: [1, 0.3, 1] }}
                  transition={{ duration: 1.6, repeat: Infinity }}
                />
                LIVE
              </span>
            </>
          ) : (
            <span className="flex flex-col items-center gap-1 text-muted-foreground">
              <WifiOffIcon className="h-6 w-6" />
              <span className="text-[11px]">Camera offline</span>
            </span>
          )}
        </div>
        <div className="flex items-center justify-between p-3">
          <span className="min-w-0">
            <span className="block truncate text-sm font-semibold">{name}</span>
            <span className="text-[11px] text-muted-foreground">{live ? detailLabel : "Last frame 09:41 AM"}</span>
          </span>
          {!live && (
            <Button size="sm" variant="outline" onClick={onRetry}>
              Retry
            </Button>
          )}
        </div>
      </div>
    );
  }
);
CameraFeedTile.displayName = "CameraFeedTile";

export { CameraFeedTile };
