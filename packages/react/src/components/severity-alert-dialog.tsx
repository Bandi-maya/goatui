"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { cn } from "../lib/utils";
import { OvInfo, OvSuccess, OvWarn } from "./overlays-shared";

export type AlertSeverity = "info" | "success" | "warning" | "destructive";

export interface SeverityAlertDialogProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  severity?: AlertSeverity;
  title?: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
  className?: string;
}

const SEV_ICON: Record<AlertSeverity, React.ReactNode> = {
  info: <OvInfo width={20} height={20} />,
  success: <OvSuccess width={20} height={20} />,
  warning: <OvWarn width={20} height={20} />,
  destructive: <OvWarn width={20} height={20} />,
};

const SEV_TONE: Record<AlertSeverity, string> = {
  info: "text-foreground",
  success: "text-foreground",
  warning: "text-foreground",
  destructive: "text-destructive",
};

const SeverityAlertDialog = React.forwardRef<HTMLDivElement, SeverityAlertDialogProps>(
  (
    {
      open,
      defaultOpen = false,
      onOpenChange,
      severity = "warning",
      title = "Discard changes?",
      description = "You have unsaved changes that will be lost.",
      confirmLabel = "Discard",
      cancelLabel = "Keep editing",
      onConfirm,
      onCancel,
      className,
    },
    ref,
  ) => {
    const [inner, setInner] = React.useState(defaultOpen);
    const isOpen = open ?? inner;
    const setOpen = (v: boolean) => {
      if (open === undefined) setInner(v);
      onOpenChange?.(v);
    };

    React.useEffect(() => {
      if (!isOpen) return;
      const onKey = (e: KeyboardEvent) => e.key === "Escape" && (setOpen(false), onCancel?.());
      document.addEventListener("keydown", onKey);
      return () => document.removeEventListener("keydown", onKey);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isOpen, open]);

    if (typeof document === "undefined" || !isOpen) return null;
    const destructive = severity === "destructive";

    return createPortal(
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="presentation">
        <div className="absolute inset-0 bg-black/60" onClick={() => { setOpen(false); onCancel?.(); }} />
        <div
          ref={ref}
          role="alertdialog"
          aria-modal="true"
          aria-label={title}
          data-severity={severity}
          className={cn("relative w-full max-w-sm rounded-xl border border-border bg-background p-5 shadow-2xl", className)}
        >
          <div className="flex items-start gap-3">
            <span className={cn("mt-0.5", SEV_TONE[severity])}>{SEV_ICON[severity]}</span>
            <div className="min-w-0 flex-1">
              <h2 className="text-sm font-semibold text-foreground">{title}</h2>
              <p className="mt-1 text-xs text-muted-foreground">{description}</p>
            </div>
          </div>
          <div className="mt-4 flex justify-end gap-2">
            {cancelLabel ? (
              <button
                type="button"
                onClick={() => { setOpen(false); onCancel?.(); }}
                className="rounded-md border border-border px-3 py-1.5 text-sm text-foreground hover:bg-accent"
              >
                {cancelLabel}
              </button>
            ) : null}
            <button
              type="button"
              onClick={() => { onConfirm?.(); setOpen(false); }}
              className={cn(
                "rounded-md px-3 py-1.5 text-sm font-medium",
                destructive
                  ? "bg-destructive text-destructive-foreground hover:opacity-90"
                  : "bg-primary text-primary-foreground hover:opacity-90",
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
SeverityAlertDialog.displayName = "SeverityAlertDialog";
export { SeverityAlertDialog };
