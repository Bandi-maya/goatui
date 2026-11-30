"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { cn } from "../lib/utils";
import { Button } from "./button";

export interface ConfirmDialogProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Element that opens the dialog. */
  trigger?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  /** Styles the confirm button as destructive. */
  destructive?: boolean;
  /** Called on confirm; the dialog closes unless this returns a promise that rejects. */
  onConfirm?: () => void | Promise<void>;
  className?: string;
}

/** Yes/no dialog with role="alertdialog". Cancel is focused first so Enter never confirms by accident. */
function ConfirmDialog({
  open,
  defaultOpen,
  onOpenChange,
  trigger,
  title,
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  destructive = false,
  onConfirm,
  className,
}: ConfirmDialogProps) {
  const [inner, setInner] = React.useState(defaultOpen ?? false);
  const [busy, setBusy] = React.useState(false);
  const isOpen = open ?? inner;
  const setOpen = (v: boolean) => {
    if (open === undefined) setInner(v);
    onOpenChange?.(v);
  };
  const confirm = async () => {
    setBusy(true);
    try {
      await onConfirm?.();
      setOpen(false);
    } catch {
      /* stay open so the caller can show the error */
    } finally {
      setBusy(false);
    }
  };
  return (
    <DialogPrimitive.Root open={isOpen} onOpenChange={setOpen}>
      {trigger && <DialogPrimitive.Trigger asChild>{trigger}</DialogPrimitive.Trigger>}
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" />
        <DialogPrimitive.Content
          role="alertdialog"
          onPointerDownOutside={(e) => e.preventDefault()}
          className={cn("fixed left-1/2 top-1/2 z-50 grid w-full max-w-sm -translate-x-1/2 -translate-y-1/2 gap-4 rounded-xl border border-border bg-card p-6 text-card-foreground shadow-lg", className)}
        >
          <div className="space-y-1.5">
            <DialogPrimitive.Title className="text-sm font-semibold">{title}</DialogPrimitive.Title>
            <DialogPrimitive.Description className="text-xs text-muted-foreground">{description ?? "Please confirm."}</DialogPrimitive.Description>
          </div>
          <div className="flex justify-end gap-2">
            <DialogPrimitive.Close asChild>
              <Button variant="outline" autoFocus>{cancelLabel}</Button>
            </DialogPrimitive.Close>
            <Button variant={destructive ? "destructive" : "default"} loading={busy} onClick={confirm}>
              {confirmLabel}
            </Button>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

export { ConfirmDialog };
