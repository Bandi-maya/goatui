"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { OgX } from "./org-extras-shared";

export interface MemberRole {
  id: string;
  label: string;
}

export interface MemberRowProps {
  name?: string;
  email?: string;
  lastActive?: string;
  role?: string;
  roles?: MemberRole[];
  onRoleChange?: (role: string) => void;
  onRemove?: () => void;
  className?: string;
}

const DEFAULT_ROLES: MemberRole[] = [
  { id: "owner", label: "Owner" },
  { id: "admin", label: "Admin" },
  { id: "member", label: "Member" },
  { id: "viewer", label: "Viewer" },
];

const MemberRow = React.forwardRef<HTMLDivElement, MemberRowProps>(
  (
    {
      name = "Aarav Sharma",
      email = "aarav@acme.dev",
      lastActive = "2h ago",
      role = "admin",
      roles = DEFAULT_ROLES,
      onRoleChange,
      onRemove,
      className,
    },
    ref,
  ) => {
    const initials = name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
    return (
      <div ref={ref} className={cn("flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-accent/40", className)}>
        <span aria-hidden className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-bold text-foreground">
          {initials}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-foreground">{name}</p>
          <p className="truncate text-[11px] text-muted-foreground">{email}</p>
        </div>
        <span className="hidden shrink-0 text-[11px] text-muted-foreground sm:inline">Active {lastActive}</span>
        <select
          aria-label={`Role for ${name}`}
          value={role}
          onChange={(e) => onRoleChange?.(e.target.value)}
          className="shrink-0 rounded-md border border-input bg-background px-2 py-1 text-xs text-foreground"
        >
          {roles.map((r) => (
            <option key={r.id} value={r.id}>{r.label}</option>
          ))}
        </select>
        {onRemove ? (
          <button
            type="button"
            aria-label={`Remove ${name}`}
            onClick={onRemove}
            className="shrink-0 rounded-md p-1 text-muted-foreground hover:bg-accent hover:text-foreground"
          >
            <OgX width={12} height={12} />
          </button>
        ) : null}
      </div>
    );
  },
);
MemberRow.displayName = "MemberRow";
export { MemberRow };
