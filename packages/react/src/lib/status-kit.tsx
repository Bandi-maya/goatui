"use client";

import * as React from "react";
import { cn } from "./utils";

export type Tone = "ok" | "warn" | "bad" | "info" | "idle";

export const toneText: Record<Tone, string> = { ok: "text-success", warn: "text-warning", bad: "text-destructive", info: "text-primary", idle: "text-muted-foreground" };
export const toneBg: Record<Tone, string> = { ok: "bg-success", warn: "bg-warning", bad: "bg-destructive", info: "bg-primary", idle: "bg-muted-foreground" };
/** Words that go with each tone, so state never relies on color alone. */
export const toneWord: Record<Tone, string> = { ok: "OK", warn: "Warning", bad: "Problem", info: "Info", idle: "Idle" };

export function formatBytes(n: number) {
  if (n < 1024) return `${n} B`;
  const u = ["KB", "MB", "GB", "TB"];
  let i = -1, v = n;
  do { v /= 1024; i++; } while (v >= 1024 && i < u.length - 1);
  return `${v >= 10 ? Math.round(v) : Math.round(v * 10) / 10} ${u[i]}`;
}

export function Bar({ value, max = 100, tone = "info", label, className }: { value: number; max?: number; tone?: Tone; label: string; className?: string }) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <div role="progressbar" aria-label={label} aria-valuenow={Math.round(value)} aria-valuemin={0} aria-valuemax={max} className={cn("h-2 w-full overflow-hidden rounded-full bg-muted", className)}>
      <div className={cn("h-full rounded-full transition-[width] duration-300 ease-out motion-reduce:transition-none", toneBg[tone])} style={{ width: `${pct}%` }} />
    </div>
  );
}

export const smallBtn = "inline-flex min-h-11 items-center justify-center rounded-lg px-3 text-sm font-medium text-foreground transition-[transform,background-color] hover:bg-muted active:scale-95 disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
export const card = "rounded-2xl border border-border bg-card p-4 text-card-foreground";
