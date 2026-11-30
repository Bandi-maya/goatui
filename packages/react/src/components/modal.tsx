"use client";

import * as React from "react";
import { ModalShell, useControllable, type ModalAppearance, type ModalPlacement } from "../lib/modal-core";

export interface ModalProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  title: React.ReactNode;
  description?: React.ReactNode;
  children?: React.ReactNode;
  /** Pinned actions below the body. */
  footer?: React.ReactNode;
  /** Visual style: default, glass, brutalist, gradient, cinema or ios. */
  appearance?: ModalAppearance;
  /** Where the panel sits. Center is a dialog, the others are edge sheets. */
  placement?: ModalPlacement;
  fullScreen?: boolean;
  /** Hide the visible title but keep it for screen readers. */
  hideTitle?: boolean;
  showClose?: boolean;
  /** Block Escape and outside press. */
  locked?: boolean;
  trigger?: React.ReactElement<{ onClick?: React.MouseEventHandler }>;
  className?: string;
}

/** The general dialog. Free content, six appearances, five placements, optional full screen. */
function Modal({ open, defaultOpen, onOpenChange, trigger, children, footer, ...shell }: ModalProps) {
  const [isOpen, set] = useControllable(open, defaultOpen, onOpenChange);
  return (
    <>
      {trigger && React.cloneElement(trigger, { onClick: (e) => (trigger.props.onClick?.(e), set(true)) })}
      <ModalShell open={isOpen} onOpenChange={set} {...shell}>
        <div className="mt-4 min-h-0 flex-1 overflow-y-auto">{children}</div>
        {footer && <div className="mt-4 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">{footer}</div>}
      </ModalShell>
    </>
  );
}
Modal.displayName = "Modal";

export { Modal };
