"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { useControllable, InitialsAvatar } from "../lib/select-shared";

export interface AppShellNavItemWorker {
  label: string;
  href?: string;
  icon?: React.ReactNode;
  badge?: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
}

export interface AppShellPropsWorker extends React.HTMLAttributes<HTMLDivElement> {
  logo?: React.ReactNode;
  navItems?: AppShellNavItemWorker[];
  navLabel?: string;
  user?: { name: string; email?: string };
  topbarTitle?: React.ReactNode;
  topbarActions?: React.ReactNode;
  sidebarOpen?: boolean;
  defaultSidebarOpen?: boolean;
  onSidebarOpenChange?: (open: boolean) => void;
  children?: React.ReactNode;
}

function MenuIcon({ className }: { className?: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={cn("size-5", className)} aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" /></svg>;
}

/** Migration of gallery dashboard-page-1 (goat-blocks). App shell: sidebar nav + topbar, mobile drawer, token-styled. */
export const AppShellWorker = React.forwardRef<HTMLDivElement, AppShellPropsWorker>(function AppShellWorker(
  {
    className, logo, navItems = [], navLabel = "Dashboard", user, topbarTitle, topbarActions,
    sidebarOpen, defaultSidebarOpen = false, onSidebarOpenChange, children, ...props
  }, ref
) {
  const [open, setOpen] = useControllable<boolean>(sidebarOpen, defaultSidebarOpen, onSidebarOpenChange);

  const nav = (
    <nav aria-label={navLabel} className="mt-4">
      <ul className="space-y-1">
        {navItems.map((item) => {
          const cls = cn(
            "flex items-center justify-between gap-2 rounded-lg px-4 py-2 text-sm transition-colors",
            FOCUS_RING,
            item.active ? "bg-muted font-medium text-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"
          );
          const inner = (
            <>
              <span className="flex min-w-0 items-center gap-2">
                {item.icon}
                <span className="truncate">{item.label}</span>
              </span>
              {item.badge}
            </>
          );
          return (
            <li key={item.label}>
              {item.href ? (
                <a href={item.href} aria-current={item.active ? "page" : undefined} className={cls} onClick={item.onClick}>{inner}</a>
              ) : (
                <button type="button" aria-current={item.active ? "page" : undefined} className={cn(cls, "w-full text-left")} onClick={item.onClick}>{inner}</button>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );

  return (
    <div ref={ref} className={cn("flex h-screen overflow-hidden bg-muted/30", className)} {...props}>
      {open && (
        <div aria-hidden="true" onClick={() => setOpen(false)} className="fixed inset-0 z-30 bg-foreground/40 lg:hidden" />
      )}
      <div
        id="app-shell-sidebar"
        className={cn(
          "fixed inset-y-0 start-0 z-40 flex w-64 flex-col justify-between overflow-y-auto border-e border-border bg-card transition-[transform,visibility] duration-300 ease-out motion-reduce:transition-none",
          "lg:static lg:shrink-0 lg:translate-x-0 lg:visible",
          open ? "translate-x-0" : "invisible -translate-x-full rtl:translate-x-full"
        )}
      >
        <div className="p-4">
          <div className="grid h-12 w-32 place-content-center rounded-lg bg-muted text-sm text-muted-foreground">{logo ?? "Logo"}</div>
          {nav}
        </div>
        {user && (
          <div className="sticky inset-x-0 bottom-0 border-t border-border">
            <div className="flex items-center gap-2 bg-card p-4">
              <InitialsAvatar name={user.name} size={36} />
              <p className="min-w-0 text-xs text-foreground">
                <strong className="block truncate font-medium">{user.name}</strong>
                {user.email && <span className="block truncate text-muted-foreground">{user.email}</span>}
              </p>
            </div>
          </div>
        )}
      </div>
      <div className="flex min-w-0 flex-1 flex-col overflow-y-auto">
        <header className="flex items-center justify-between gap-4 border-b border-border bg-card px-6 py-4">
          <div className="flex min-w-0 items-center gap-4">
            <button
              type="button"
              aria-expanded={open}
              aria-controls="app-shell-sidebar"
              onClick={() => setOpen(!open)}
              className={cn("rounded-md p-2 text-muted-foreground transition-colors hover:bg-muted lg:hidden", FOCUS_RING)}
            >
              <span className="sr-only">Toggle menu</span>
              <MenuIcon />
            </button>
            <h1 className="truncate text-lg font-semibold text-foreground">{topbarTitle}</h1>
          </div>
          {topbarActions && <div className="flex shrink-0 items-center gap-2">{topbarActions}</div>}
        </header>
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
});
