"use client";

import * as React from "react";
import { card, smallBtn, toneBg, type Tone } from "../lib/status-kit";
import { cn } from "../lib/utils";

export interface BackupStatusCardProps {
  /** Last successful backup, as display text. */
  lastBackup?: string;
  nextBackup?: string;
  state: "ok" | "running" | "failed";
  /** Failure message. */
  error?: string;
  size?: string;
  onBackupNow?: () => void;
  className?: string;
}

/** Backup status with the last and next run and a Back up now button that is off while a run is active. */
function BackupStatusCard({ lastBackup, nextBackup, state, error, size, onBackupNow, className }: BackupStatusCardProps) {
  const tone: Tone = state === "ok" ? "ok" : state === "failed" ? "bad" : "info";
  const word = state === "ok" ? "Backed up" : state === "failed" ? "Backup failed" : "Backing up";
  return (
    <section aria-label="Backup status" className={cn(card, "w-full max-w-sm", className)}>
      <h3 className="flex items-center gap-2 text-sm font-semibold"><span aria-hidden="true" className={cn("size-2 rounded-full", toneBg[tone], state === "running" && "animate-pulse motion-reduce:animate-none")} />{word}</h3>
      {state === "failed" && error && <p role="alert" className="mt-1 text-sm text-destructive">{error}</p>}
      <dl className="mt-2 space-y-1 text-sm">
        {lastBackup && <div className="flex justify-between"><dt className="text-muted-foreground">Last backup</dt><dd>{lastBackup}</dd></div>}
        {nextBackup && <div className="flex justify-between"><dt className="text-muted-foreground">Next backup</dt><dd>{nextBackup}</dd></div>}
        {size && <div className="flex justify-between"><dt className="text-muted-foreground">Size</dt><dd>{size}</dd></div>}
      </dl>
      <button type="button" disabled={state === "running"} onClick={onBackupNow} className={cn(smallBtn, "mt-2 bg-primary text-primary-foreground hover:bg-primary/90")}>{state === "running" ? "Backing up..." : state === "failed" ? "Try again" : "Back up now"}</button>
    </section>
  );
}

export { BackupStatusCard };
