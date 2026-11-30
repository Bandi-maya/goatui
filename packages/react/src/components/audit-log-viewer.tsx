"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ChevronDownIcon } from "../lib/icons";

export type AuditAction = "created" | "updated" | "deleted" | "invited";

export interface AuditEntry {
  id: string;
  actor: string;
  action: AuditAction;
  target: string;
  time: string;
  detail?: string;
}

export interface AuditLogViewerProps extends React.HTMLAttributes<HTMLDivElement> {
  entries?: AuditEntry[];
  title?: string;
}

const DEFAULT_ENTRIES: AuditEntry[] = [
  { id: "a1", actor: "Maya", action: "invited", target: "ravi@northwind.co", time: "09:41", detail: "Invited as Editor to the Northwind workspace." },
  { id: "a2", actor: "Tom", action: "updated", target: "Billing email", time: "09:12", detail: "Changed billing@northwind.co to accounts@northwind.co." },
  { id: "a3", actor: "Maya", action: "deleted", target: "Old API key", time: "08:57", detail: "Revoked key nk_live_...4f2a after rotation." },
  { id: "a4", actor: "Priya", action: "created", target: "Project Atlas", time: "08:20", detail: "Created from the Website template." },
];

const FILTERS: Array<"all" | AuditAction> = ["all", "created", "updated", "deleted"];

const TONE: Record<AuditAction, string> = {
  created: "bg-success",
  updated: "bg-primary",
  deleted: "bg-destructive",
  invited: "bg-warning",
};

const AuditLogViewer = React.forwardRef<HTMLDivElement, AuditLogViewerProps>(
  ({ className, entries = DEFAULT_ENTRIES, title = "Audit log", ...props }, ref) => {
    const [filter, setFilter] = React.useState<(typeof FILTERS)[number]>("all");
    const [openId, setOpenId] = React.useState<string | null>(null);
    const shown = entries.filter((e) => filter === "all" || e.action === filter);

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
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-serif text-lg text-foreground">{title}</h3>
          <div className="flex gap-1">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={cn(
                  "min-h-11 rounded px-2 text-xs capitalize transition-colors duration-150",
                  filter === f ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
        <ul className="divide-y divide-dashed divide-border">
          {shown.map((e) => {
            const open = openId === e.id;
            return (
              <li key={e.id}>
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setOpenId(open ? null : e.id)}
                  className="flex min-h-11 w-full items-center gap-2 py-2 text-left transition-colors duration-150 hover:bg-muted/50"
                >
                  <span className={cn("h-2 w-2 shrink-0 rounded-full", TONE[e.action])} aria-hidden />
                  <span className="min-w-0 flex-1 truncate text-sm text-foreground">
                    <span className="font-medium">{e.actor}</span>
                    <span className="text-muted-foreground"> {e.action} </span>
                    {e.target}
                  </span>
                  <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{e.time}</span>
                  <ChevronDownIcon
                    className={cn("h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform duration-150", open && "rotate-180")}
                  />
                </button>
                {open && e.detail && (
                  <p className="pb-3 pl-4 pr-2 text-xs leading-relaxed text-muted-foreground">{e.detail}</p>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    );
  }
);
AuditLogViewer.displayName = "AuditLogViewer";

export { AuditLogViewer };
