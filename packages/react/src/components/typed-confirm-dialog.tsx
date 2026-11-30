"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { cn } from "../lib/utils";
import { OvWarn } from "./overlays-shared";

export interface TypedConfirmDialogProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Exact phrase the user must type to enable confirmation. */
  confirmText?: string;
  title?: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
  className?: string;
}

const TypedConfirmDialog = React.forwardRef<HTMLDivElement, TypedConfirmDialogProps>(
  (
    {
      open,
      defaultOpen = false,
      onOpenChange,
      confirmText = "CONFIRM",
      title = "Are you sure?",
      description = "This action cannot be undone.",
      confirmLabel = "Confirm",
      cancelLabel = "Cancel",
      onConfirm,
      onCancel,
      className,
    },
    ref,
  ) => {
    const [inner, setInner] = React.useState(defaultOpen);
    const isOpen = open ?? inner;
    const [typed, setTyped] = React.useState("");
    const matches = typed.trim() === confirmText;

    const setOpen = (v: boolean) => {
      if (open === undefined) setInner(v);
      onOpenChange?.(v);
      if (!v) setTyped("");
    };

    if (typeof document === "undefined" || !isOpen) return null;

    return createPortal(
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="presentation">
        <div className="absolute inset-0 bg-black/60" onClick={() => { setOpen(false); onCancel?.(); }} />
        <div
          ref={ref}
          role="alertdialog"
          aria-modal="true"
          aria-label={title}
          className={cn(
            "relative w-full max-w-md rounded-xl border border-border bg-background p-5 shadow-2xl",
            className,
          )}
        >
          <div className="flex items-start gap-3">
            <span className="mt-0.5 text-destructive"><OvWarn width={20} height={20} /></span>
            <div className="min-w-0 flex-1">
              <h2 className="text-sm font-semibold text-foreground">{title}</h2>
              <p className="mt-1 text-xs text-muted-foreground">{description}</p>
            </div>
          </div>
          <label className="mt-4 block text-xs text-muted-foreground">
            Type <span className="font-mono font-semibold text-foreground">{confirmText}</span> to continue
            <input
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              aria-label="Confirmation phrase"
              className="mt-1.5 w-full rounded-md border border-input bg-background px-3 py-2 font-mono text-sm text-foreground outline-none focus:ring-2 focus:ring-ring"
            />
          </label>
          <div className="mt-4 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => { setOpen(false); onCancel?.(); }}
              className="rounded-md border border-border px-3 py-1.5 text-sm text-foreground hover:bg-accent"
            >
              {cancelLabel}
            </button>
            <button
              type="button"
              disabled={!matches}
              onClick={() => { if (matches) { onConfirm?.(); setOpen(false); } }}
              className={cn(
                "rounded-md px-3 py-1.5 text-sm font-medium",
                matches
                  ? "bg-destructive text-destructive-foreground hover:opacity-90"
                  : "cursor-not-allowed bg-muted text-muted-foreground",
              )}
            >
              {confirmLabel}
            </button>
          </div>
        </div>
      </div>,
      document.body,
    );
  },
);
TypedConfirmDialog.displayName = "TypedConfirmDialog";
export { TypedConfirmDialog };
