"use client";

import * as React from "react";
import { ModalShell, useControllable, type ModalPlacement } from "../lib/modal-core";
import { cn } from "../lib/utils";

export interface SlideSheetProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Edge the sheet slides in from. */
  side?: Exclude<ModalPlacement, "center">;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Content below the heading. */
  children?: React.ReactNode;
  /** Pinned to the bottom of the sheet, usually action buttons. */
  footer?: React.ReactNode;
  trigger?: React.ReactElement<{ onClick?: React.MouseEventHandler }>;
  className?: string;
}

/** An edge-attached panel for filters, details and navigation on small screens. Bottom sheets show a grab handle. */
function SlideSheet({ open, defaultOpen, onOpenChange, side = "right", title, description, children, footer, trigger, className }: SlideSheetProps) {
  const [isOpen, set] = useControllable(open, defaultOpen, onOpenChange);
  return (
    <>
      {trigger && React.cloneElement(trigger, { onClick: (e) => (trigger.props.onClick?.(e), set(true)) })}
      <ModalShell open={isOpen} onOpenChange={set} placement={side} title={title} description={description} className={className}>
        {side === "bottom" && <span aria-hidden className="absolute left-1/2 top-2 h-1 w-10 -translate-x-1/2 rounded-full bg-border" />}
        <div className={cn("mt-4 min-h-0 flex-1 overflow-y-auto")}>{children}</div>
        {footer && <div className="mt-4 flex flex-col-reverse gap-2 border-t border-border pt-4 sm:flex-row sm:justify-end">{footer}</div>}
      </ModalShell>
    </>
  );
}
SlideSheet.displayName = "SlideSheet";

export { SlideSheet };
