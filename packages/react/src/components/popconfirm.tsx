"use client";

import * as React from "react";
import * as Popover from "@radix-ui/react-popover";
import { cn } from "../lib/utils";
import { modalBtnDanger, modalBtnGhost, modalBtnPrimary } from "../lib/modal-core";

export interface PopconfirmProps {
  /** The element that asks. Rendered with asChild. */
  trigger: React.ReactElement;
  title: React.ReactNode;
  description?: React.ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  tone?: "default" | "danger";
  /** Runs on confirm. A returned promise keeps the popover open and busy until it settles. */
  onConfirm: () => void | Promise<void>;
  onCancel?: () => void;
  side?: "top" | "right" | "bottom" | "left";
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
}

/** A small confirm bubble anchored to its trigger. Lighter than a modal, for row-level actions. */
function Popconfirm({ trigger, title, description, confirmLabel = "Yes", cancelLabel = "No", tone = "default", onConfirm, onCancel, side = "top", open, defaultOpen, onOpenChange, className }: PopconfirmProps) {
  const [inner, setInner] = React.useState(!!defaultOpen);
  const isOpen = open ?? inner;
  const [busy, setBusy] = React.useState(false);
  const set = (v: boolean) => {
    if (busy) return;
    if (open === undefined) setInner(v);
    onOpenChange?.(v);
  };
  const run = async () => {
    try {
      setBusy(true);
      await onConfirm();
    } finally {
      setBusy(false);
    }
    if (open === undefined) setInner(false);
    onOpenChange?.(false);
  };
  return (
    <Popover.Root open={isOpen} onOpenChange={set}>
      <Popover.Trigger asChild>{trigger}</Popover.Trigger>
      <Popover.Portal>
        <Popover.Content role="alertdialog" aria-label={typeof title === "string" ? title : "Confirm"} side={side} sideOffset={8} className={cn("z-50 w-64 rounded-xl border border-border bg-card p-3 text-card-foreground shadow-xl outline-none", className)}>
          <p className="text-sm font-medium">{title}</p>
          {description && <p className="mt-1 text-xs text-muted-foreground">{description}</p>}
          <div className="mt-3 flex justify-end gap-2">
            <button type="button" className={cn(modalBtnGhost, "min-h-8 px-3 text-xs")} disabled={busy} onClick={() => (set(false), onCancel?.())}>{cancelLabel}</button>
            <button type="button" className={cn(tone === "danger" ? modalBtnDanger : modalBtnPrimary, "min-h-8 px-3 text-xs")} disabled={busy} aria-busy={busy || undefined} onClick={run}>{confirmLabel}</button>
          </div>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
Popconfirm.displayName = "Popconfirm";

export { Popconfirm };
