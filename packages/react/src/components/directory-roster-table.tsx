"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface DirectoryMember {
  id?: string | number;
  name: string;
  email: string;
  role: string;
  team: string;
  joined: string;
  /** Presence: offline greys the avatar. */
  status?: string;
}

export interface DirectoryRosterTableProps extends React.HTMLAttributes<HTMLDivElement> {
  members?: DirectoryMember[];
  /** Action button label per row; row action reports the member. */
  actionLabel?: string;
  onAction?: (member: DirectoryMember) => void;
}

const AVA_TONES = ["bg-primary", "bg-accent", "bg-success", "bg-warning", "bg-destructive"];

const DEMO_MEMBERS: DirectoryMember[] = [
  { id: 1, name: "Asha Verma", email: "asha@goatui.dev", role: "Design Lead", team: "Studio", joined: "2025-03-14", status: "Active" },
  { id: 2, name: "Rohan Iyer", email: "rohan@goatui.dev", role: "Engineer", team: "Platform", joined: "2025-04-14", status: "Active" },
  { id: 3, name: "Meera Nair", email: "meera@goatui.dev", role: "PM", team: "Core", joined: "2025-05-14", status: "Away" },
  { id: 4, name: "Dev Kulkarni", email: "dev@goatui.dev", role: "Engineer", team: "Infra", joined: "2025-06-14", status: "Active" },
  { id: 5, name: "Sana Sheikh", email: "sana@goatui.dev", role: "Data", team: "Core", joined: "2025-07-14", status: "Offline" },
];

/** People directory with avatar initials, team chips and a row action. */
const DirectoryRosterTable = React.forwardRef<HTMLDivElement, DirectoryRosterTableProps>(
  ({ members = DEMO_MEMBERS, actionLabel = "Message", onAction, className, ...props }, ref) => (
    <div ref={ref} className={cn("w-full overflow-x-auto rounded-xl border border-border bg-card", className)} {...props}>
      <table className="w-full border-collapse text-left text-[13px]">
        <thead>
          <tr className="border-b border-border text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
            <th className="px-3 py-2.5">Member</th>
            <th className="px-3 py-2.5">Role</th>
            <th className="px-3 py-2.5">Team</th>
            <th className="px-3 py-2.5">Joined</th>
            <th className="px-3 py-2.5 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {members.map((p, i) => (
            <tr key={p.id ?? p.email} className="transition-colors hover:bg-muted/40">
              <td className="px-3 py-2.5">
                <span className="flex items-center gap-2.5">
                  <span
                    className={cn(
                      "grid size-8 shrink-0 place-items-center rounded-full text-[11px] font-bold text-primary-foreground",
                      AVA_TONES[i % AVA_TONES.length],
                      p.status === "Offline" && "opacity-40"
                    )}
                  >
                    {p.name.split(" ").map((w) => w[0]).join("")}
                  </span>
                  <span>
                    <span className="block text-[13px] font-semibold text-foreground">{p.name}</span>
                    <small className="text-[11px] text-muted-foreground">{p.email}</small>
                  </span>
                </span>
              </td>
              <td className="px-3 py-2.5 text-foreground">{p.role}</td>
              <td className="px-3 py-2.5">
                <span className="rounded-full border border-border bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground">{p.team}</span>
              </td>
              <td className="px-3 py-2.5 tabular-nums text-muted-foreground">{p.joined}</td>
              <td className="px-3 py-2.5 text-right">
                <button
                  type="button"
                  onClick={() => onAction?.(p)}
                  className={cn("min-h-[36px] rounded-md border border-border px-3 text-[12px] font-semibold text-foreground transition-colors hover:bg-muted", FOCUS_RING)}
                >
                  {actionLabel}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
);
DirectoryRosterTable.displayName = "DirectoryRosterTable";

export { DirectoryRosterTable };
