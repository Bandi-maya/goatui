"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Switch } from "./switch";

export interface RoleSummary {
  id: string;
  name: string;
  members: number;
}

export interface PermissionGroup {
  group: string;
  items: Array<{ id: string; label: string }>;
}

export interface RolesPermissionsPanelProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  roles?: RoleSummary[];
  groups?: PermissionGroup[];
  enabled?: Record<string, string[]>;
  title?: string;
  subtitle?: string;
  onChange?: (roleId: string, enabled: string[]) => void;
}

const DEFAULT_ROLES: RoleSummary[] = [
  { id: "admin", name: "Admin", members: 2 },
  { id: "editor", name: "Editor", members: 5 },
  { id: "viewer", name: "Viewer", members: 11 },
];

const DEFAULT_GROUPS: PermissionGroup[] = [
  {
    group: "Content",
    items: [
      { id: "content.publish", label: "Publish content" },
      { id: "content.delete", label: "Delete content" },
    ],
  },
  {
    group: "Workspace",
    items: [
      { id: "workspace.invite", label: "Invite members" },
      { id: "workspace.billing", label: "Manage billing" },
    ],
  },
];

const DEFAULT_ENABLED: Record<string, string[]> = {
  admin: ["content.publish", "content.delete", "workspace.invite", "workspace.billing"],
  editor: ["content.publish", "workspace.invite"],
  viewer: [],
};

const RolesPermissionsPanel = React.forwardRef<HTMLDivElement, RolesPermissionsPanelProps>(
  (
    {
      className,
      roles = DEFAULT_ROLES,
      groups = DEFAULT_GROUPS,
      enabled: enabledProp,
      title = "Roles",
      subtitle = "Permissions",
      onChange,
      ...props
    },
    ref
  ) => {
    const [role, setRole] = React.useState(roles[0]?.id ?? "");
    const [inner, setInner] = React.useState<Record<string, string[]>>(DEFAULT_ENABLED);
    const enabled = enabledProp ?? inner;
    const current = enabled[role] ?? [];

    const commit = (roleId: string, next: string[]) => {
      if (enabledProp === undefined) setInner((m) => ({ ...m, [roleId]: next }));
      onChange?.(roleId, next);
    };
    const toggle = (perm: string, on: boolean) =>
      commit(role, on ? [...current, perm] : current.filter((p) => p !== perm));

    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="mb-3">
          <h3 className="font-serif text-lg text-foreground">{title}</h3>
          <p className="text-xs text-muted-foreground">{subtitle}</p>
        </div>
        <div role="tablist" aria-label="Roles" className="mb-3 flex flex-wrap gap-1 rounded-md bg-muted p-1">
          {roles.map((r) => (
            <button
              key={r.id}
              type="button"
              role="tab"
              aria-selected={role === r.id}
              onClick={() => setRole(r.id)}
              className={cn(
                "min-h-11 flex-1 rounded px-2 text-sm transition-colors duration-150",
                role === r.id ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {r.name}
              <span className="ml-1 text-xs tabular-nums text-muted-foreground">{r.members}</span>
            </button>
          ))}
        </div>
        <div className="flex flex-col gap-3">
          {groups.map((g) => (
            <div key={g.group}>
              <p className="mb-1 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">{g.group}</p>
              <div className="divide-y divide-dashed divide-border rounded-md border border-border">
                {g.items.map((it) => (
                  <div key={it.id} className="flex min-h-11 items-center justify-between gap-2 px-3">
                    <span className="text-sm text-foreground">{it.label}</span>
                    <Switch
                      checked={current.includes(it.id)}
                      onCheckedChange={(on) => toggle(it.id, on === true)}
                      aria-label={`${it.label} for ${role}`}
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
);
RolesPermissionsPanel.displayName = "RolesPermissionsPanel";

export { RolesPermissionsPanel };
