"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { OgCheck, OgX } from "./org-extras-shared";

export interface RolePermissionRowProps {
  permission?: string;
  description?: string;
  /** Which roles have this permission. */
  roles?: { id: string; label: string }[];
  granted?: string[];
  /** Editable: clicking a cell toggles and reports. */
  onToggle?: (roleId: string, granted: string[]) => void;
  className?: string;
}

const DEFAULT_ROLE_COLS = [
  { id: "owner", label: "Owner" },
  { id: "admin", label: "Admin" },
  { id: "member", label: "Member" },
];

const RolePermissionRow = React.forwardRef<HTMLDivElement, RolePermissionRowProps>(
  (
    {
      permission = "Manage billing",
      description,
      roles = DEFAULT_ROLE_COLS,
      granted = ["owner"],
      onToggle,
      className,
    },
    ref,
  ) => {
    const editable = Boolean(onToggle);
    const toggle = (roleId: string) => {
      if (!onToggle) return;
      const next = granted.includes(roleId) ? granted.filter((g) => g !== roleId) : [...granted, roleId];
      onToggle(roleId, next);
    };

    return (
      <div ref={ref} className={cn("flex items-center gap-3 border-b border-border px-3 py-2.5 last:border-0", className)}>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-foreground">{permission}</p>
          {description ? <p className="text-[11px] text-muted-foreground">{description}</p> : null}
        </div>
        <div className="flex shrink-0 gap-2" role="group" aria-label={`${permission} by role`}>
          {roles.map((role) => {
            const on = granted.includes(role.id);
            const cell = on ? <OgCheck width={13} height={13} /> : <OgX width={13} height={13} />;
            return editable ? (
              <button
                key={role.id}
                type="button"
                role="checkbox"
                aria-checked={on}
                aria-label={`${permission} - ${role.label}`}
                onClick={() => toggle(role.id)}
                className={cn(
                  "flex h-7 w-14 items-center justify-center rounded-md border",
                  on ? "border-primary/40 bg-primary/10 text-primary" : "border-border text-muted-foreground/50 hover:bg-accent",
                )}
              >
                {cell}
              </button>
            ) : (
              <span
                key={role.id}
                aria-label={`${role.label}: ${on ? "allowed" : "not allowed"}`}
                className={cn(
                  "flex h-7 w-14 items-center justify-center rounded-md border",
                  on ? "border-primary/40 bg-primary/10 text-primary" : "border-border text-muted-foreground/40",
                )}
              >
                {cell}
              </span>
            );
          })}
        </div>
      </div>
    );
  },
);
RolePermissionRow.displayName = "RolePermissionRow";
export { RolePermissionRow };
