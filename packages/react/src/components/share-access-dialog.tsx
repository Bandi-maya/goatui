"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon, GlobeIcon } from "../lib/icons";

export type AccessLevel = "Viewer" | "Commenter" | "Editor" | "Owner";

export interface SharePerson {
  id: string;
  name: string;
  email: string;
  level: AccessLevel;
}

export interface ShareAccessDialogProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  resourceName?: string;
  people?: SharePerson[];
  levels?: AccessLevel[];
  generalAccess?: string;
  link?: string;
  onLevelChange?: (id: SharePerson["id"], level: AccessLevel) => void;
  onCopyLink?: () => void;
}

const DEFAULT_PEOPLE: SharePerson[] = [
  { id: "s-1", name: "Bandi Maya", email: "bandi@studio.example", level: "Owner" },
  { id: "s-2", name: "Asha Rao", email: "asha@studio.example", level: "Editor" },
  { id: "s-3", name: "Dev Patel", email: "dev@studio.example", level: "Commenter" },
  { id: "s-4", name: "Lena Kim", email: "lena@studio.example", level: "Viewer" },
];

const DEFAULT_LEVELS: AccessLevel[] = ["Viewer", "Commenter", "Editor", "Owner"];

function initials(name: string) {
  return name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
}

const ShareAccessDialog = React.forwardRef<HTMLDivElement, ShareAccessDialogProps>(
  (
    {
      className,
      resourceName = "Q4 launch deck",
      people = DEFAULT_PEOPLE,
      levels = DEFAULT_LEVELS,
      generalAccess = "Anyone at Studio with the link can view",
      link = "goatui.app/d/q4-launch",
      onLevelChange,
      onCopyLink,
      ...props
    },
    ref
  ) => {
    const [copied, setCopied] = React.useState(false);
    return (
      <div
        ref={ref}
        role="dialog"
        aria-label={`Share ${resourceName}`}
        className={cn(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <h3 className="font-serif text-lg text-foreground">Share {resourceName}</h3>
        <div className="mt-3 flex items-center gap-2 rounded-md border border-border p-2.5">
          <GlobeIcon className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-xs font-medium text-foreground">{generalAccess}</span>
            <span className="block truncate font-mono text-[11px] text-muted-foreground">{link}</span>
          </span>
          <button
            type="button"
            onClick={() => {
              setCopied(true);
              onCopyLink?.();
            }}
            className="inline-flex shrink-0 items-center gap-1 rounded-md border border-border px-2 py-1 text-[11px] font-medium text-foreground transition-colors hover:bg-muted"
          >
            {copied ? (
              <>
                <CheckIcon className="h-3 w-3 text-success" aria-hidden />
                Copied
              </>
            ) : (
              "Copy link"
            )}
          </button>
        </div>
        <p className="mt-3 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          People with access
        </p>
        <ul className="mt-2 space-y-2">
          {people.map((p) => (
            <li key={p.id} className="flex items-center gap-3">
              <span
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[11px] font-semibold text-primary"
                aria-hidden
              >
                {initials(p.name)}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm text-foreground">{p.name}</span>
                <span className="block truncate text-[11px] text-muted-foreground">{p.email}</span>
              </span>
              <select
                aria-label={`Access level for ${p.name}`}
                value={p.level}
                disabled={p.level === "Owner"}
                onChange={(e) => onLevelChange?.(p.id, e.target.value as AccessLevel)}
                className="shrink-0 rounded-md border border-border bg-background px-1.5 py-1 text-xs text-foreground disabled:opacity-60"
              >
                {levels.map((l) => (
                  <option key={l} value={l}>
                    {l}
                  </option>
                ))}
              </select>
            </li>
          ))}
        </ul>
      </div>
    );
  }
);
ShareAccessDialog.displayName = "ShareAccessDialog";

export { ShareAccessDialog };
