"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { TrashIcon } from "../lib/icons";

export type MemberRole = "Owner" | "Admin" | "Member" | "Viewer";

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: MemberRole;
  lastActive: string;
  isYou?: boolean;
}

export interface TeamMembersTableProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  members?: TeamMember[];
  roles?: MemberRole[];
  title?: string;
  onRoleChange?: (id: TeamMember["id"], role: MemberRole) => void;
  onRemove?: (id: TeamMember["id"]) => void;
}

const DEFAULT_MEMBERS: TeamMember[] = [
  { id: "u-1", name: "Bandi Maya", email: "bandi@studio.example", role: "Owner", lastActive: "now", isYou: true },
  { id: "u-2", name: "Asha Rao", email: "asha@studio.example", role: "Admin", lastActive: "5m ago" },
  { id: "u-3", name: "Dev Patel", email: "dev@studio.example", role: "Member", lastActive: "2h ago" },
  { id: "u-4", name: "Lena Kim", email: "lena@studio.example", role: "Viewer", lastActive: "1d ago" },
];

const DEFAULT_ROLES: MemberRole[] = ["Owner", "Admin", "Member", "Viewer"];

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

const TeamMembersTable = React.forwardRef<HTMLDivElement, TeamMembersTableProps>(
  (
    {
      className,
      members = DEFAULT_MEMBERS,
      roles = DEFAULT_ROLES,
      title = "Team members",
      onRoleChange,
      onRemove,
      ...props
    },
    ref
  ) => (
    <div
      ref={ref}
      className={cn(
        "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
        "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
        className
      )}
      {...props}
    >
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-serif text-lg text-foreground">{title}</h3>
        <span className="text-[11px] tabular-nums text-muted-foreground">{members.length} people</span>
      </div>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[26rem] text-left text-sm">
          <thead>
            <tr className="border-b border-border text-[11px] uppercase tracking-wide text-muted-foreground">
              <th scope="col" className="pb-2 pr-3 font-medium">Member</th>
              <th scope="col" className="pb-2 pr-3 font-medium">Role</th>
              <th scope="col" className="pb-2 pr-3 font-medium">Last active</th>
              <th scope="col" className="pb-2 font-medium">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {members.map((m) => (
              <tr key={m.id} className="border-b border-dashed border-border last:border-0">
                <td className="py-2.5 pr-3">
                  <span className="flex items-center gap-2.5">
                    <span
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[11px] font-semibold text-primary"
                      aria-hidden
                    >
                      {initials(m.name)}
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-sm text-foreground">
                        {m.name}
                        {m.isYou ? <span className="ml-1 text-[11px] text-muted-foreground">(you)</span> : null}
                      </span>
                      <span className="block truncate text-[11px] text-muted-foreground">{m.email}</span>
                    </span>
                  </span>
                </td>
                <td className="py-2.5 pr-3">
                  <select
                    aria-label={`Role for ${m.name}`}
                    value={m.role}
                    disabled={m.isYou}
                    onChange={(e) => onRoleChange?.(m.id, e.target.value as MemberRole)}
                    className="rounded-md border border-border bg-background px-1.5 py-1 text-xs text-foreground disabled:opacity-60"
                  >
                    {roles.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="py-2.5 pr-3 text-xs tabular-nums text-muted-foreground">{m.lastActive}</td>
                <td className="py-2.5 text-right">
                  {m.isYou ? null : (
                    <button
                      type="button"
                      onClick={() => onRemove?.(m.id)}
                      aria-label={`Remove ${m.name}`}
                      className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                    >
                      <TrashIcon className="h-3.5 w-3.5" aria-hidden />
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
);
TeamMembersTable.displayName = "TeamMembersTable";

export { TeamMembersTable };
