"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/use-controllable";
import { CheckIcon, ChevronDownIcon } from "../lib/icons";

export interface SetupStep { id: string; title: string; description?: string; actionLabel?: string }

export interface SetupChecklistWidgetProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  heading?: string;
  steps: readonly SetupStep[];
  /** Ids of finished steps. Controlled. */
  done?: readonly string[];
  defaultDone?: readonly string[];
  onDoneChange?: (ids: readonly string[]) => void;
  onStepAction?: (id: string) => void;
}

/** Getting-started card. The first unfinished step is open with its action, and a bar shows how far along you are. */
const SetupChecklistWidget = React.forwardRef<HTMLDivElement, SetupChecklistWidgetProps>(({ heading = "Get set up", steps, done, defaultDone = [], onDoneChange, onStepAction, className, ...props }, ref) => {
  const [d, setD] = useControllable<readonly string[]>(done, defaultDone, onDoneChange);
  const firstOpen = steps.find((s) => !d.includes(s.id))?.id ?? null;
  const [open, setOpen] = React.useState<string | null>(null);
  const shown = open ?? firstOpen;
  return (
    <div ref={ref} className={cn("rounded-md border border-border bg-card", className)} {...props}>
      <div className="p-4 pb-3">
        <div className="flex items-baseline justify-between"><p className="text-sm font-medium text-foreground">{heading}</p><p className="text-xs tabular-nums text-muted-foreground">{d.length} of {steps.length}</p></div>
        <div role="progressbar" aria-label={heading} aria-valuemin={0} aria-valuemax={steps.length} aria-valuenow={d.length} className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-primary transition-[width] duration-300" style={{ width: `${steps.length ? (d.length / steps.length) * 100 : 0}%` }} /></div>
      </div>
      <ul className="border-t border-border">
        {steps.map((s) => {
          const isDone = d.includes(s.id), isOpen = shown === s.id;
          return (
            <li key={s.id} className="border-b border-border last:border-b-0">
              <div className="flex items-center gap-3 px-4 py-2">
                <button type="button" role="checkbox" aria-checked={isDone} aria-label={`Mark ${s.title} ${isDone ? "not done" : "done"}`} onClick={() => setD(isDone ? d.filter((x) => x !== s.id) : [...d, s.id])} className={cn("flex h-5 w-5 shrink-0 items-center justify-center rounded-full border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", isDone ? "border-primary bg-primary text-primary-foreground" : "border-input bg-background")}>{isDone && <CheckIcon className="h-3 w-3" />}</button>
                <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? "" : s.id)} className="flex min-h-9 flex-1 items-center justify-between gap-2 rounded-md text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><span className={cn("text-sm", isDone ? "text-muted-foreground line-through" : "text-foreground")}>{s.title}</span><ChevronDownIcon className={cn("h-4 w-4 text-muted-foreground transition-transform duration-200", isOpen && "rotate-180")} /></button>
              </div>
              {isOpen && (s.description || s.actionLabel) && (
                <div className="px-4 pb-3 pl-12">
                  {s.description && <p className="text-xs text-muted-foreground">{s.description}</p>}
                  {s.actionLabel && !isDone && <button type="button" onClick={() => onStepAction?.(s.id)} className="mt-2 h-9 rounded-md bg-primary px-3 text-xs font-medium text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background">{s.actionLabel}</button>}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
});
SetupChecklistWidget.displayName = "SetupChecklistWidget";

export { SetupChecklistWidget };
