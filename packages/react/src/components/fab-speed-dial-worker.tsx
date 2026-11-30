"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface SpeedDialActionWorker {
  id: string;
  label: string;
  icon: React.ReactNode;
  onSelect?: () => void;
}

export interface FabSpeedDialPropsWorker extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  actions: SpeedDialActionWorker[];
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Icon of the main button. It rotates 45 degrees when open. */
  icon?: React.ReactNode;
  label?: string;
}

/** Floating action button that fans out labelled actions upward. Escape closes it and returns focus to the main button. */
const FabSpeedDialWorker = React.forwardRef<HTMLDivElement, FabSpeedDialPropsWorker>(
  ({ actions, open, defaultOpen = false, onOpenChange, icon = "+", label = "Actions", className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultOpen);
    const isOpen = open ?? inner;
    const main = React.useRef<HTMLButtonElement>(null);
    const set = (v: boolean) => { setInner(v); onOpenChange?.(v); };
    const uid = React.useId();
    return (
      <div
        ref={ref}
        className={cn("inline-flex flex-col-reverse items-end gap-3", className)}
        onKeyDown={(e) => { if (e.key === "Escape" && isOpen) { set(false); main.current?.focus(); } }}
        {...props}
      >
        <button ref={main} type="button" aria-label={label} aria-expanded={isOpen} aria-controls={uid} onClick={() => set(!isOpen)} className="grid size-14 place-items-center rounded-full bg-primary text-2xl text-primary-foreground shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
          <span aria-hidden className={cn("transition-transform duration-200 motion-reduce:transition-none", isOpen && "rotate-45")}>{icon}</span>
        </button>
        <ul id={uid} hidden={!isOpen} className="flex flex-col items-end gap-2">
          {actions.map((a) => (
            <li key={a.id}>
              <button type="button" onClick={() => { a.onSelect?.(); set(false); }} className="flex items-center gap-2 rounded-full border border-border bg-card py-1.5 pl-4 pr-1.5 text-sm font-medium text-card-foreground shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                {a.label}
                <span aria-hidden className="grid size-8 place-items-center rounded-full bg-muted">{a.icon}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    );
  }
);
FabSpeedDialWorker.displayName = "FabSpeedDialWorker";
export { FabSpeedDialWorker };
