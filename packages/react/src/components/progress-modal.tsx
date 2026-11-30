"use client";

import * as React from "react";
import { ModalShell, modalBtnGhost, modalBtnPrimary } from "../lib/modal-core";
import { CheckIcon } from "../lib/icons";
import { cn } from "../lib/utils";

export type TaskStatus = "pending" | "active" | "done" | "error";

export interface ProgressTask {
  id: string;
  label: string;
  status: TaskStatus;
}

export interface ProgressModalProps {
  open: boolean;
  onOpenChange?: (open: boolean) => void;
  title: string;
  tasks: readonly ProgressTask[];
  /** Called by the Cancel button while work is running. Hidden when omitted. */
  onCancel?: () => void;
  /** Called by the Done button once every task is done. */
  onDone?: () => void;
  className?: string;
}

/** Shows a checklist of tasks with an overall bar. Cannot be dismissed until all tasks finish or one fails. */
function ProgressModal({ open, onOpenChange, title, tasks, onCancel, onDone, className }: ProgressModalProps) {
  const done = tasks.filter((t) => t.status === "done").length;
  const failed = tasks.some((t) => t.status === "error");
  const finished = done === tasks.length || failed;
  const pct = tasks.length ? Math.round((done / tasks.length) * 100) : 0;
  return (
    <ModalShell open={open} onOpenChange={onOpenChange ?? (() => {})} title={title} showClose={false} locked={!finished} description={failed ? "Something went wrong." : finished ? "All tasks finished." : `${done} of ${tasks.length} done`} className={className}>
      <div className="mt-4 h-2 overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label={title}>
        <div className={cn("h-full transition-[width] duration-300", failed ? "bg-destructive" : "bg-primary")} style={{ width: `${pct}%` }} />
      </div>
      <ul className="mt-4 space-y-2">
        {tasks.map((t) => (
          <li key={t.id} data-status={t.status} className={cn("flex items-center gap-2 text-sm", t.status === "pending" && "text-muted-foreground", t.status === "error" && "text-destructive")}>
            <span aria-hidden className={cn("grid size-5 place-items-center rounded-full border text-[10px]", t.status === "done" && "border-transparent bg-primary text-primary-foreground", t.status === "active" && "animate-pulse border-primary")}>
              {t.status === "done" ? <CheckIcon className="size-3" /> : t.status === "error" ? "!" : ""}
            </span>
            <span>{t.label}</span>
            <span className="sr-only">{t.status}</span>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex justify-end gap-2">
        {!finished && onCancel && <button type="button" className={modalBtnGhost} onClick={onCancel}>Cancel</button>}
        {finished && <button type="button" className={modalBtnPrimary} onClick={() => (onDone?.(), onOpenChange?.(false))}>{failed ? "Close" : "Done"}</button>}
      </div>
    </ModalShell>
  );
}
ProgressModal.displayName = "ProgressModal";

export { ProgressModal };
