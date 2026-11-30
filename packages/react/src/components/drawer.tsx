"use client";

import * as React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from "framer-motion";
import { cn } from "../lib/utils";
import { XIcon } from "../lib/icons";
import { useControllable } from "../lib/modal-core";

export interface DrawerProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  side?: "left" | "right" | "bottom";
  title: React.ReactNode;
  description?: React.ReactNode;
  children?: React.ReactNode;
  footer?: React.ReactNode;
  /** Drag toward the edge, or flick, to close. */
  swipeToClose?: boolean;
  /** Without a backdrop the page behind stays usable (non-modal). */
  modal?: boolean;
  trigger?: React.ReactElement<{ onClick?: React.MouseEventHandler }>;
  /** Width (left/right) or height (bottom) as a Tailwind class. */
  sizeClassName?: string;
  className?: string;
}

const pos = {
  left: { cls: "inset-y-0 left-0 rounded-r-2xl", hidden: { x: "-100%" }, axis: "x" as const, sign: -1, size: "w-80 max-w-[85vw]" },
  right: { cls: "inset-y-0 right-0 rounded-l-2xl", hidden: { x: "100%" }, axis: "x" as const, sign: 1, size: "w-80 max-w-[85vw]" },
  bottom: { cls: "inset-x-0 bottom-0 rounded-t-2xl", hidden: { y: "100%" }, axis: "y" as const, sign: 1, size: "max-h-[85vh]" },
};

/** An edge drawer with swipe-to-close. Left and right drawers hold navigation or detail, a bottom drawer suits touch screens. */
function Drawer({ open, defaultOpen, onOpenChange, side = "right", title, description, children, footer, swipeToClose = true, modal = true, trigger, sizeClassName, className }: DrawerProps) {
  const [isOpen, set] = useControllable(open, defaultOpen, onOpenChange);
  const reduce = useReducedMotion();
  const p = pos[side];
  const onEnd = (_: unknown, info: PanInfo) => {
    const d = (p.axis === "x" ? info.offset.x : info.offset.y) * p.sign;
    const v = (p.axis === "x" ? info.velocity.x : info.velocity.y) * p.sign;
    if (d > 80 || v > 500) set(false);
  };
  return (
    <>
      {trigger && React.cloneElement(trigger, { onClick: (e) => (trigger.props.onClick?.(e), set(true)) })}
      <Dialog.Root open={isOpen} onOpenChange={set} modal={modal}>
        <AnimatePresence>
          {isOpen && (
            <Dialog.Portal forceMount>
              {modal && (
                <Dialog.Overlay asChild forceMount>
                  <motion.div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.18 }} />
                </Dialog.Overlay>
              )}
              <Dialog.Content asChild forceMount {...(description ? {} : { "aria-describedby": undefined })} onInteractOutside={(e) => !modal && e.preventDefault()}>
                <motion.div
                  data-side={side}
                  className={cn("fixed z-50 flex flex-col border border-border bg-card p-5 text-card-foreground shadow-xl outline-none", p.cls, sizeClassName ?? p.size, className)}
                  initial={reduce ? { opacity: 0 } : p.hidden}
                  animate={{ x: 0, y: 0, opacity: 1 }}
                  exit={reduce ? { opacity: 0 } : p.hidden}
                  transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 38 }}
                  drag={swipeToClose && !reduce ? p.axis : false}
                  dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
                  dragElastic={{ left: side === "left" ? 0.6 : 0, right: side === "right" ? 0.6 : 0, top: 0, bottom: side === "bottom" ? 0.6 : 0 }}
                  onDragEnd={onEnd}
                >
                  {side === "bottom" && <span aria-hidden className="absolute left-1/2 top-2 h-1 w-10 -translate-x-1/2 rounded-full bg-border" />}
                  <Dialog.Title className="pr-8 text-lg font-semibold leading-tight">{title}</Dialog.Title>
                  {description && <Dialog.Description className="mt-1 text-sm text-muted-foreground">{description}</Dialog.Description>}
                  <div className="mt-4 min-h-0 flex-1 overflow-y-auto">{children}</div>
                  {footer && <div className="mt-4 flex gap-2 border-t border-border pt-4">{footer}</div>}
                  <Dialog.Close aria-label="Close" className="absolute right-3 top-3 grid size-8 cursor-pointer place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                    <XIcon className="size-4" />
                  </Dialog.Close>
                </motion.div>
              </Dialog.Content>
            </Dialog.Portal>
          )}
        </AnimatePresence>
      </Dialog.Root>
    </>
  );
}
Drawer.displayName = "Drawer";

export { Drawer };
