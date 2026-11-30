"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { toneBg } from "../lib/status-kit";

export type ConnectionState = "online" | "connecting" | "offline";

export interface ConnectionPillProps {
  state: ConnectionState;
  /** Called when the pill is pressed while offline, to retry. When omitted the pill is not a button. */
  onRetry?: () => void;
  className?: string;
}

const copy: Record<ConnectionState, string> = { online: "Connected", connecting: "Reconnecting", offline: "Offline" };

/** Connection status pill. Shows a word and a dot; when offline and onRetry is set, it becomes a Retry button. */
function ConnectionPill({ state, onRetry, className }: ConnectionPillProps) {
  const dot = <span aria-hidden="true" className={cn("size-2 rounded-full", state === "online" ? toneBg.ok : state === "connecting" ? cn(toneBg.warn, "animate-pulse motion-reduce:animate-none") : toneBg.bad)} />;
  const base = cn("inline-flex min-h-8 items-center gap-2 rounded-full border border-border bg-card px-3 text-sm text-foreground", className);
  if (state === "offline" && onRetry) return <button type="button" onClick={onRetry} className={cn(base, "min-h-11 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring")}>{dot}Offline, retry</button>;
  return <span role="status" className={base}>{dot}{copy[state]}</span>;
}

export { ConnectionPill };
