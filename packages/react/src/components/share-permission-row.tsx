"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export type SharePermission = "viewer" | "commenter" | "editor" | "none";

export interface SharePermissionRowProps extends Omit<LoaderBaseProps, "children" | "onChange"> {
  name: string;
  email?: string;
  role: SharePermission;
  onRoleChange: (next: SharePermission) => void;
  /** Roles in the menu. Owners cannot be changed. */
  roles?: SharePermission[];
  owner?: boolean;
}

const LABEL: Record<SharePermission, string> = { viewer: "Can view", commenter: "Can comment", editor: "Can edit", none: "Remove access" };

/** Person with a role select. Owners show a fixed Owner tag instead. */
export const SharePermissionRow = React.forwardRef<HTMLDivElement, SharePermissionRowProps>(({ name, email, role, onRoleChange, roles = ["viewer", "commenter", "editor", "none"], owner, className, label, ...props }, ref) => {
  const id = React.useId();
  return (
    <div ref={ref} role="listitem" aria-label={label ?? name} className={cn("box-border flex w-full items-center gap-3", className)} {...props}>
      <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-muted text-xs font-semibold text-muted-foreground">{name.split(/\s+/).slice(0, 2).map((p) => p[0]?.toUpperCase()).join("")}</span>
      <div className="grid min-w-0 flex-1"><span className="truncate text-sm font-medium text-foreground">{name}</span>{email && <span className="truncate text-xs text-muted-foreground">{email}</span>}</div>
      {owner ? <span className="shrink-0 text-xs text-muted-foreground">Owner</span> : (<><label htmlFor={id} className="sr-only">Role for {name}</label><select id={id} value={role} onChange={(e) => onRoleChange(e.target.value as SharePermission)} className={cn("h-8 shrink-0 appearance-none rounded-md border border-border bg-card px-2 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", role === "none" ? "text-destructive" : "text-foreground")}>{roles.map((r) => <option key={r} value={r}>{LABEL[r]}</option>)}</select></>)}
    </div>
  );
});
SharePermissionRow.displayName = "SharePermissionRow";
