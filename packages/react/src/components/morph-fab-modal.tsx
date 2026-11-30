"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { focusRing, useControllable, useDialogBehavior } from "../lib/overlay-utils";

export interface MorphFabModalProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Accessible name of the floating button. */
  label?: string;
  icon?: React.ReactNode;
  title: string;
  children: React.ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

/** A floating button that grows into a panel from its own corner. */
const MorphFabModal = React.forwardRef<HTMLDivElement, MorphFabModalProps>(({ label = "Open", icon = "+", title, children, open, defaultOpen = false, onOpenChange, className, ...props }, ref) => {
  const [isOpen, setOpen] = useControllable(open, defaultOpen, onOpenChange);
  const close = () => setOpen(false);
  const dlg = useDialogBehavior(isOpen, close);
  const titleId = React.useId();
  return (
    <div ref={ref} className={cn("relative inline-flex", className)} {...props}>
      {!isOpen ? (
        <button type="button" aria-label={label} aria-haspopup="dialog" onClick={() => setOpen(true)} className={cn("grid size-14 place-items-center rounded-full bg-primary text-2xl text-primary-foreground shadow-lg transition-transform active:scale-[0.96]", focusRing)}>
          <span aria-hidden="true">{icon}</span>
        </button>
      ) : (
        <div ref={dlg} role="dialog" aria-modal="true" aria-labelledby={titleId} tabIndex={-1} className="w-[min(88vw,320px)] origin-bottom-right rounded-2xl border border-border bg-card p-4 text-card-foreground shadow-2xl animate-in fade-in zoom-in-50 duration-200 motion-reduce:animate-none">
          <div className="mb-2 flex items-center justify-between gap-2">
            <h2 id={titleId} className="text-sm font-semibold">{title}</h2>
            <button type="button" aria-label="Close" onClick={close} className={cn("grid size-11 place-items-center rounded-full text-muted-foreground hover:text-foreground", focusRing)}>✕</button>
          </div>
          {children}
        </div>
      )}
    </div>
  );
});
MorphFabModal.displayName = "MorphFabModal";

export { MorphFabModal };
