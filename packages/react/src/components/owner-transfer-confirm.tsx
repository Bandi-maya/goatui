"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { SeverityAlertDialog } from "./severity-alert-dialog";

export interface OwnerTransferConfirmProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Member receiving ownership. */
  newOwner?: string;
  currentOwner?: string;
  onTransfer?: () => void;
  onCancel?: () => void;
  className?: string;
}

/* Wraps SeverityAlertDialog with transfer-specific copy. */
const OwnerTransferConfirm = React.forwardRef<HTMLDivElement, OwnerTransferConfirmProps>(
  (
    {
      open,
      defaultOpen,
      onOpenChange,
      newOwner = "Priya Nair",
      currentOwner = "you",
      onTransfer,
      onCancel,
      className,
    },
    ref,
  ) => (
    <SeverityAlertDialog
      ref={ref as React.Ref<HTMLDivElement>}
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
      severity="warning"
      title={`Make ${newOwner} the billing owner?`}
      description={`${newOwner} will manage the subscription, invoices and payment methods. ${currentOwner === "you" ? "You" : currentOwner} will keep an admin seat. This change is logged in the audit trail.`}
      confirmLabel="Transfer ownership"
      cancelLabel="Keep current owner"
      onConfirm={onTransfer}
      onCancel={onCancel}
      className={cn(className)}
    />
  ),
);
OwnerTransferConfirm.displayName = "OwnerTransferConfirm";
export { OwnerTransferConfirm };
