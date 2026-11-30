"use client";

import * as React from "react";
import { Bar, formatBytes, smallBtn } from "../lib/status-kit";
import { cn } from "../lib/utils";

export interface DownloadRowProps {
  name: string;
  size: number;
  received: number;
  /** Speed in bytes per second, shown while active. */
  speed?: number;
  paused?: boolean;
  onPauseChange?: (paused: boolean) => void;
  onCancel?: () => void;
  /** Shown when finished. */
  onOpen?: () => void;
  className?: string;
}

/** One row of a download manager: progress, speed, time left, Pause or Resume, Cancel, and Open when done. */
function DownloadRow({ name, size, received, speed, paused, onPauseChange, onCancel, onOpen, className }: DownloadRowProps) {
  const done = received >= size;
  const left = speed && speed > 0 && !paused && !done ? Math.ceil((size - received) / speed) : null;
  return (
    <div className={cn("rounded-2xl border border-border bg-card p-3 text-card-foreground", className)}>
      <div className="flex items-center justify-between gap-2"><span className="truncate text-sm font-medium">{name}</span><span className="shrink-0 text-xs text-muted-foreground tabular-nums">{done ? "Done" : paused ? "Paused" : speed ? `${formatBytes(speed)}/s` : ""}{left !== null ? `, ${left}s left` : ""}</span></div>
      <Bar value={received} max={size} tone={done ? "ok" : paused ? "warn" : "info"} label={`${name} download`} className="mt-2" />
      <div className="mt-1 flex items-center justify-between"><span className="text-xs text-muted-foreground tabular-nums">{formatBytes(received)} of {formatBytes(size)}</span>
        <span>{done ? <button type="button" className={smallBtn} onClick={onOpen}>Open</button> : <><button type="button" className={smallBtn} onClick={() => onPauseChange?.(!paused)}>{paused ? "Resume" : "Pause"}</button><button type="button" className={smallBtn} onClick={onCancel}>Cancel</button></>}</span>
      </div>
    </div>
  );
}

export { DownloadRow };
