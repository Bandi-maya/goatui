"use client";

import * as React from "react";
import { ModalShell, type ModalAppearance, modalBtnDanger, modalBtnGhost, modalBtnPrimary, useControllable } from "../lib/modal-core";

export interface ConfirmModalProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  title: React.ReactNode;
  description?: React.ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  /** "danger" colours the confirm button as destructive. */
  tone?: "default" | "danger";
  /** Runs on confirm. If it returns a promise the modal shows a busy state and closes when it settles. */
  onConfirm?: () => void | Promise<void>;
  onCancel?: () => void;
  /** Element that opens the modal. */
  trigger?: React.ReactElement<{ onClick?: React.MouseEventHandler }>;
  /** Visual style. "ios" gives the compact centred alert. */
  appearance?: ModalAppearance;
  /** The user must type this exact text before Confirm is enabled (type-to-confirm). */
  confirmText?: string;
  /** Stack the buttons vertically (iOS style). */
  stacked?: boolean;
  className?: string;
}

/** A yes/no decision as an alert dialog. Outside press does not dismiss it; Cancel and the close button do. */
function ConfirmModal({ open, defaultOpen, onOpenChange, title, description, confirmLabel = "Confirm", cancelLabel = "Cancel", tone = "default", onConfirm, onCancel, trigger, appearance, confirmText, stacked, className }: ConfirmModalProps) {
  const [isOpen, set] = useControllable(open, defaultOpen, onOpenChange);
  const [busy, setBusy] = React.useState(false);
  const [typed, setTyped] = React.useState("");
  const inputId = React.useId();
  const locked = confirmText !== undefined && typed !== confirmText;
  React.useEffect(() => { if (!isOpen) setTyped(""); }, [isOpen]);
  const confirm = async () => {
    try {
      setBusy(true);
      await onConfirm?.();
      set(false);
    } finally {
      setBusy(false);
    }
  };
  return (
    <>
      {trigger && React.cloneElement(trigger, { onClick: (e) => (trigger.props.onClick?.(e), set(true)) })}
      <ModalShell open={isOpen} onOpenChange={(v) => (!busy && set(v), !v && !busy && onCancel?.())} role="alertdialog" appearance={appearance} title={title} description={description} locked={busy} className={className}>
        {confirmText !== undefined && (
          <div className="mt-4 space-y-1.5 text-left">
            <label htmlFor={inputId} className="text-sm">Type <b>{confirmText}</b> to confirm</label>
            <input id={inputId} autoComplete="off" value={typed} onChange={(e) => setTyped(e.target.value)} className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring" />
          </div>
        )}
        <div className={stacked || appearance === "ios" ? "mt-6 flex flex-col gap-2" : "mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end"}>
          <button type="button" className={modalBtnGhost} disabled={busy} onClick={() => (set(false), onCancel?.())}>
            {cancelLabel}
          </button>
          <button type="button" className={tone === "danger" ? modalBtnDanger : modalBtnPrimary} disabled={busy || locked} aria-busy={busy || undefined} onClick={confirm}>
            {confirmLabel}
          </button>
        </div>
      </ModalShell>
    </>
  );
}
ConfirmModal.displayName = "ConfirmModal";

export { ConfirmModal };
