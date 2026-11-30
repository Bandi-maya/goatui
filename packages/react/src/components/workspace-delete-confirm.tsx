"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { TypedConfirmDialog } from "./typed-confirm-dialog";

export interface WorkspaceDeleteConfirmProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Workspace name; also the exact phrase to type. */
  workspaceName?: string;
  memberCount?: number;
  onDelete?: () => void;
  onCancel?: () => void;
  className?: string;
}

/* Wraps TypedConfirmDialog so the confirm phrase is the workspace name itself. */
const WorkspaceDeleteConfirm = React.forwardRef<HTMLDivElement, WorkspaceDeleteConfirmProps>(
  (
    { open, defaultOpen, onOpenChange, workspaceName = "acme-studio", memberCount, onDelete, onCancel, className },
    ref,
  ) => (
    <TypedConfirmDialog
      ref={ref as React.Ref<HTMLDivElement>}
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
      confirmText={workspaceName}
      title={`Delete ${workspaceName}?`}
      description={`All projects, files and${memberCount !== undefined ? ` ${memberCount} members' access` : " member access"} will be removed permanently. Type the workspace name to confirm.`}
      confirmLabel="Delete workspace"
      cancelLabel="Keep workspace"
      onConfirm={onDelete}
      onCancel={onCancel}
      className={cn(className)}
    />
  ),
);
WorkspaceDeleteConfirm.displayName = "WorkspaceDeleteConfirm";
export { WorkspaceDeleteConfirm };
