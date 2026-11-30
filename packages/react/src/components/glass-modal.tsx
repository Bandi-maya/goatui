"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { GlassPanel } from "./glass-panel";
import { cn } from "../lib/utils";

export interface GlassModalProps {
  /** Element that opens the modal, rendered via asChild. */
  children?: React.ReactElement;
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm?: () => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
}

const btn = "min-h-11 rounded-full px-5 text-sm font-semibold transition-transform active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

/** Modal dialog drawn as a liquid glass lens. Focus is trapped, Escape and the backdrop close it. */
function GlassModal({ children, title, description, confirmLabel = "Confirm", cancelLabel = "Cancel", onConfirm, open, defaultOpen, onOpenChange, className }: GlassModalProps) {
  return (
    <DialogPrimitive.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      {children && <DialogPrimitive.Trigger asChild>{children}</DialogPrimitive.Trigger>}
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" />
        <DialogPrimitive.Content className={cn("fixed left-1/2 top-1/2 z-50 w-[calc(100vw-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 outline-none", className)}>
          <GlassPanel height={270} radius={22} inset={12}>
            <div className="w-full text-left">
              <DialogPrimitive.Title className="text-lg font-semibold">{title}</DialogPrimitive.Title>
              {description ? (
                <DialogPrimitive.Description className="mt-2 text-sm text-white/85">{description}</DialogPrimitive.Description>
              ) : (
                <DialogPrimitive.Description className="sr-only">{title}</DialogPrimitive.Description>
              )}
              <div className="mt-5 flex justify-end gap-2">
                <DialogPrimitive.Close className={cn(btn, "hover:bg-white/10")}>{cancelLabel}</DialogPrimitive.Close>
                <DialogPrimitive.Close className={cn(btn, "bg-white text-black")} onClick={onConfirm}>
                  {confirmLabel}
                </DialogPrimitive.Close>
              </div>
            </div>
          </GlassPanel>
          <DialogPrimitive.Close aria-label="Close" className="absolute right-5 top-5 flex size-11 items-center justify-center rounded-full text-white transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><path d="M1 1l10 10M11 1 1 11" /></svg>
          </DialogPrimitive.Close>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

export { GlassModal };
