"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { focusRing, useClickOutside, useControllable, useEscape } from "../lib/overlay-utils";

export interface SpeedDialAction {
  id: string;
  label: string;
  icon: React.ReactNode;
}

export interface SpeedDialFABProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onSelect"> {
  actions: readonly SpeedDialAction[];
  onAction?: (id: string) => void;
  /** Accessible name of the main button. */
  label?: string;
  icon?: React.ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

/** A floating button that fans out labelled actions upward. */
const SpeedDialFAB = React.forwardRef<HTMLDivElement, SpeedDialFABProps>(({ actions, onAction, label = "Actions", icon = "+", open, defaultOpen = false, onOpenChange, className, ...props }, ref) => {
  const [isOpen, setOpen] = useControllable(open, defaultOpen, onOpenChange);
  const wrap = React.useRef<HTMLDivElement>(null);
  React.useImperativeHandle(ref, () => wrap.current as HTMLDivElement);
  useEscape(isOpen, () => setOpen(false));
  useClickOutside(isOpen, wrap, () => setOpen(false));
  const menuId = React.useId();
  return (
    <div ref={wrap} className={cn("relative inline-flex flex-col items-end gap-3", className)} {...props}>
      {isOpen ? (
        <ul id={menuId} role="menu" aria-label={label} className="flex flex-col items-end gap-2">
          {actions.map((a, i) => (
            <li key={a.id} role="none" style={{ animationDelay: `${(actions.length - 1 - i) * 30}ms` }} className="animate-in fade-in slide-in-from-bottom-2 duration-200 fill-mode-both motion-reduce:animate-none">
              <button
                type="button"
                role="menuitem"
                onClick={() => { onAction?.(a.id); setOpen(false); }}
                className={cn("flex min-h-11 items-center gap-2 rounded-full border border-border bg-card py-1 pl-4 pr-1.5 text-sm font-medium text-card-foreground shadow-md transition-transform active:scale-[0.96]", focusRing)}
              >
                {a.label}
                <span aria-hidden="true" className="grid size-9 place-items-center rounded-full bg-secondary">{a.icon}</span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}
      <button
        type="button"
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={isOpen ? menuId : undefined}
        onClick={() => setOpen(!isOpen)}
        className={cn("grid size-14 place-items-center rounded-full bg-primary text-2xl text-primary-foreground shadow-lg transition-transform active:scale-[0.96]", focusRing)}
      >
        <span aria-hidden="true" className={cn("transition-transform duration-200 motion-reduce:transition-none", isOpen && "rotate-45")}>{icon}</span>
      </button>
    </div>
  );
});
SpeedDialFAB.displayName = "SpeedDialFAB";

export { SpeedDialFAB };
