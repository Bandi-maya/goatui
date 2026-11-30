"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { InitialsAvatar } from "../lib/select-shared";

export interface AppShellRailItem {
  label: string;
  icon: React.ReactNode;
  href?: string;
  active?: boolean;
  onClick?: () => void;
}

export interface AppShellRailProps extends React.HTMLAttributes<HTMLDivElement> {
  logo?: React.ReactNode;
  items?: AppShellRailItem[];
  navLabel?: string;
  user?: { name: string };
  topbarTitle?: React.ReactNode;
  topbarActions?: React.ReactNode;
  children?: React.ReactNode;
}

/** Icon-rail variant of the app shell (gallery dashboard-page-1 sidebar collapsed to icons). */
export const AppShellRail = React.forwardRef<HTMLDivElement, AppShellRailProps>(function AppShellRail(
  { className, logo, items = [], navLabel = "Dashboard", user, topbarTitle, topbarActions, children, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex h-screen overflow-hidden bg-muted/30", className)} {...props}>
      <div className="flex w-16 shrink-0 flex-col items-center justify-between border-e border-border bg-card py-4">
        <div className="flex flex-col items-center gap-4">
          <div className="grid size-10 place-content-center rounded-lg bg-muted text-xs text-muted-foreground">{logo ?? "G"}</div>
          <nav aria-label={navLabel}>
            <ul className="space-y-1">
              {items.map((item) => {
                const cls = cn(
                  "grid size-10 place-content-center rounded-lg transition-colors",
                  FOCUS_RING,
                  item.active ? "bg-muted text-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                );
                return (
                  <li key={item.label}>
                    {item.href ? (
                      <a href={item.href} aria-current={item.active ? "page" : undefined} aria-label={item.label} title={item.label} className={cls} onClick={item.onClick}>{item.icon}</a>
                    ) : (
                      <button type="button" aria-current={item.active ? "page" : undefined} aria-label={item.label} title={item.label} className={cls} onClick={item.onClick}>{item.icon}</button>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
        {user && <InitialsAvatar name={user.name} size={36} />}
      </div>
      <div className="flex min-w-0 flex-1 flex-col overflow-y-auto">
        <header className="flex items-center justify-between gap-4 border-b border-border bg-card px-6 py-4">
          <h1 className="truncate text-lg font-semibold text-foreground">{topbarTitle}</h1>
          {topbarActions && <div className="flex shrink-0 items-center gap-2">{topbarActions}</div>}
        </header>
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
});
