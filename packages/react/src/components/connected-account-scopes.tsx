"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { PvLink } from "./privacy-shared";

export interface PermissionScope {
  id: string;
  label: string;
  description?: string;
}

export interface ConnectedAccountScopesProps {
  provider?: string;
  account?: string;
  scopes?: PermissionScope[];
  connectedSince?: string;
  onManage?: () => void;
  onDisconnect?: () => void;
  className?: string;
}

const DEFAULT_SCOPES: PermissionScope[] = [
  { id: "profile", label: "Basic profile", description: "Name, avatar and email address" },
  { id: "calendar", label: "Calendar", description: "Read your events to suggest meeting times" },
  { id: "drive", label: "Files", description: "Attach files you pick to projects" },
];

const ConnectedAccountScopes = React.forwardRef<HTMLDivElement, ConnectedAccountScopesProps>(
  (
    {
      provider = "Google",
      account = "bandi@example.com",
      scopes = DEFAULT_SCOPES,
      connectedSince = "Jan 2026",
      onManage,
      onDisconnect,
      className,
    },
    ref,
  ) => (
    <div ref={ref} className={cn("rounded-xl border border-border bg-card p-4", className)}>
      <div className="flex items-center gap-2.5">
        <span className="text-muted-foreground"><PvLink /></span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-foreground">{provider}</p>
          <p className="truncate text-[11px] text-muted-foreground">{account} - connected {connectedSince}</p>
        </div>
        {onDisconnect ? (
          <button type="button" onClick={onDisconnect} className="shrink-0 rounded-md px-2.5 py-1 text-xs font-medium text-destructive hover:bg-destructive/10">
            Disconnect
          </button>
        ) : null}
      </div>
      <p className="mt-3 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Has access to</p>
      <ul className="mt-1.5 flex flex-col gap-1.5">
        {scopes.map((s) => (
          <li key={s.id} className="flex items-start gap-2 text-xs">
            <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
            <div>
              <span className="font-medium text-foreground">{s.label}</span>
              {s.description ? <span className="text-muted-foreground"> - {s.description}</span> : null}
            </div>
          </li>
        ))}
      </ul>
      {onManage ? (
        <button type="button" onClick={onManage} className="mt-3 text-xs font-medium text-foreground underline underline-offset-2 hover:opacity-80">
          Manage at {provider}
        </button>
      ) : null}
    </div>
  ),
);
ConnectedAccountScopes.displayName = "ConnectedAccountScopes";
export { ConnectedAccountScopes };
