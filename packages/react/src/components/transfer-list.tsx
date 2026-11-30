"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { springSoft, type LoaderBaseProps } from "../lib/loader-utils";
import { CheckIcon, DownloadIcon, FileIcon, PauseIcon, PlayIcon } from "../lib/icons";

export interface TransferItem {
  /** File name. */
  file: string;
  /** Display size, e.g. "18.2 MB". */
  size: string;
  /** Progress 0 to 100. */
  pct: number;
  /** Lane state. */
  state: "run" | "pause" | "done";
}

export interface TransferListProps extends LoaderBaseProps {
  /** Transfers to show. */
  items: TransferItem[];
  /** Heading. */
  title?: string;
  /** Called when a lane's pause or resume button is clicked. */
  onStateChange?: (file: string, next: "run" | "pause") => void;
}

/** Transfer lanes with honest run, pause and done states. */
export const TransferList = React.forwardRef<HTMLDivElement, TransferListProps>(
  ({ items, title = "Transfers", onStateChange, className, ...props }, ref) => {
    const rm = useReducedMotion();
    return (
      <div ref={ref} className={cn("w-full max-w-96 rounded-xl border border-border bg-card p-4", className)} {...props}>
        <div className="mb-3 flex items-baseline justify-between">
          <h3 className="m-0 text-sm font-semibold text-foreground">{title}</h3>
          <span className="text-xs text-muted-foreground">{items.length} file{items.length === 1 ? "" : "s"}</span>
        </div>
        <ul className="m-0 list-none p-0 grid gap-3">
          {items.map((lane, i) => {
            const pct = Math.max(0, Math.min(100, lane.pct));
            return (
              <motion.li
                key={lane.file}
                className="flex items-center gap-3"
                initial={rm ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...springSoft, delay: rm ? 0 : i * 0.1 }}
              >
                <span className="grid size-8 flex-none place-items-center rounded-lg bg-secondary text-muted-foreground">
                  {lane.state === "done" ? <CheckIcon width={15} height={15} /> : lane.state === "pause" ? <PauseIcon width={15} height={15} /> : <FileIcon width={15} height={15} />}
                </span>
                <div className="grid min-w-0 flex-1 gap-1.5">
                  <div className="flex items-baseline justify-between gap-3">
                    <strong className="truncate text-xs font-semibold text-foreground">{lane.file}</strong>
                    <span className="flex-none text-[11px] tabular-nums text-muted-foreground">
                      {lane.state === "done" ? lane.size : `${pct}% · ${lane.size}`}
                    </span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={lane.file}>
                    <motion.div
                      className={cn("h-full origin-left rounded-full", lane.state === "done" ? "bg-success" : lane.state === "pause" ? "bg-muted-foreground/60" : "bg-primary")}
                      initial={false}
                      animate={{ scaleX: pct / 100 }}
                      transition={springSoft}
                    />
                  </div>
                </div>
                <button
                  type="button"
                  className="grid size-7 flex-none place-items-center rounded-md border border-border bg-card text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40"
                  onClick={() => onStateChange?.(lane.file, lane.state === "run" ? "pause" : "run")}
                  disabled={lane.state === "done"}
                  aria-label={lane.state === "done" ? `Download ${lane.file}` : lane.state === "pause" ? `Resume ${lane.file}` : `Pause ${lane.file}`}
                >
                  {lane.state === "done" ? <DownloadIcon width={14} height={14} /> : lane.state === "pause" ? <PlayIcon width={13} height={13} /> : <PauseIcon width={13} height={13} />}
                </button>
              </motion.li>
            );
          })}
        </ul>
      </div>
    );
  }
);
TransferList.displayName = "TransferList";
