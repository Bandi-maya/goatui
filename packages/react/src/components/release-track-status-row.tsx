"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export type ReleaseTrack = "internal" | "closed" | "open" | "production";
export type ReleaseStatus = "draft" | "in-review" | "rolling-out" | "live" | "halted";
export interface ReleaseTrackStatusRowProps extends Base {
  track: ReleaseTrack;
  status: ReleaseStatus;
  /** Version text, for example "2.4.0 (118)". */
  version: string;
  onOpen?: () => void;
}

const TRACK: Record<ReleaseTrack, string> = { internal: "Internal testing", closed: "Closed testing", open: "Open testing", production: "Production" };
const STATUS: Record<ReleaseStatus, { word: string; cls: string }> = {
  draft: { word: "Draft", cls: "bg-muted" },
  "in-review": { word: "In review", cls: "bg-warning/20" },
  "rolling-out": { word: "Rolling out", cls: "bg-primary/15" },
  live: { word: "Live", cls: "bg-success/15" },
  halted: { word: "Halted", cls: "bg-destructive/15" },
};

/** Release track row with the build version and a status word. */
export const ReleaseTrackStatusRow = React.forwardRef<HTMLDivElement, ReleaseTrackStatusRowProps>(({ track, status, version, onOpen, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
    <div className="w-0 min-w-0 flex-1 overflow-hidden"><p className="m-0 truncate text-sm font-semibold text-foreground">{label ?? TRACK[track]}</p><p className="m-0 truncate text-xs tabular-nums text-muted-foreground">{version}</p></div>
    <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", STATUS[status].cls)}>{STATUS[status].word}</span>
    {onOpen && <button type="button" onClick={onOpen} aria-label={`Open ${TRACK[track]} release`} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Open</button>}
  </div>
));
ReleaseTrackStatusRow.displayName = "ReleaseTrackStatusRow";
