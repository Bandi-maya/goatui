"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { checklistProgress } from "./onboarding-utils";

export interface SetupTask {
  id: string;
  label: string;
  description?: string;
  done?: boolean;
}

export interface SetupChecklistLauncherProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  tasks: readonly SetupTask[];
  title?: string;
  onTaskSelect?: (id: string) => void;
  onDismiss?: () => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Text when every task is done. */
  doneText?: string;
}

/** Collapsible getting-started widget with a progress bar. Finished tasks are struck through and labelled for screen readers. */
const SetupChecklistLauncher = React.forwardRef<HTMLElement, SetupChecklistLauncherProps>(({ tasks, title = "Get started", onTaskSelect, onDismiss, open, defaultOpen = false, onOpenChange, doneText = "You're all set.", className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultOpen);
  const isOpen = open ?? inner;
  const toggle = () => { if (open === undefined) setInner(!isOpen); onOpenChange?.(!isOpen); };
  const { done, total, percent } = checklistProgress(tasks);
  const id = React.useId();
  const complete = total > 0 && done === total;
  return (
    <section ref={ref} aria-label={title} className={cn("w-80 overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-sm", className)} {...props}>
      <div className="flex items-center">
        <button type="button" aria-expanded={isOpen} aria-controls={id} onClick={toggle} className="flex min-h-14 flex-1 cursor-pointer flex-col items-start justify-center gap-1 px-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <span className="text-sm font-semibold">{title}</span>
          <span className="flex w-full items-center gap-2">
            <span role="progressbar" aria-label="Setup progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent} className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted"><span className="block h-full bg-primary" style={{ width: `${percent}%` }} /></span>
            <span className="text-xs tabular-nums text-muted-foreground">{done} of {total}</span>
          </span>
        </button>
        {onDismiss && <button type="button" aria-label="Dismiss checklist" onClick={onDismiss} className="mr-2 size-8 cursor-pointer rounded-full text-xs text-muted-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">✕</button>}
      </div>
      <div id={id} hidden={!isOpen}>
        {complete && <p role="status" className="border-t border-border px-4 py-3 text-sm">{doneText}</p>}
        {total === 0 ? <p className="border-t border-border px-4 py-3 text-xs text-muted-foreground">No tasks yet.</p> : (
          <ul className="border-t border-border">
            {tasks.map((t) => (
              <li key={t.id}>
                <button type="button" disabled={t.done} onClick={() => onTaskSelect?.(t.id)} className="flex min-h-12 w-full cursor-pointer items-start gap-3 px-4 py-2 text-left hover:bg-muted/50 disabled:cursor-default disabled:hover:bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  <span aria-hidden className={cn("mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border text-[11px]", t.done ? "border-primary bg-primary text-primary-foreground" : "border-border")}>{t.done ? "✓" : ""}</span>
                  <span className="min-w-0">
                    <span className={cn("block text-sm", t.done && "text-muted-foreground line-through")}>{t.label}{t.done && <span className="sr-only"> (done)</span>}</span>
                    {t.description && !t.done && <span className="block text-xs text-muted-foreground">{t.description}</span>}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
});
SetupChecklistLauncher.displayName = "SetupChecklistLauncher";

export { SetupChecklistLauncher };
