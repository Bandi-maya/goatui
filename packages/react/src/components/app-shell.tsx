"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/bff-shared";

export interface AppShellProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** Sidebar content, or a function that gets { collapsed } so you can show icons only. */
  sidebar: React.ReactNode | ((state: { collapsed: boolean }) => React.ReactNode);
  /** Content of the top bar, after the toggle button. */
  topbar?: React.ReactNode;
  children: React.ReactNode;
  collapsed?: boolean;
  defaultCollapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  /** Sidebar width in px. Default 256. */
  sidebarWidth?: number;
  /** Width when collapsed. 0 hides it fully. Default 64. */
  collapsedWidth?: number;
  /** Accessible name of the sidebar landmark. Default "Sidebar". */
  sidebarLabel?: string;
  /** Hide the built-in toggle (put your own with the collapsed state). */
  hideToggle?: boolean;
  /** Label for the skip link. Default "Skip to content". */
  skipLabel?: string;
}

/** Page frame: collapsible sidebar, top bar and main area. Landmarks (aside, header, main), a skip link, and a toggle with aria-expanded. Width animates unless reduced motion. With collapsedWidth 0 the sidebar leaves the tab order. Desktop frame: for phones, hide or replace the sidebar yourself. */
export function AppShell({ sidebar, topbar, children, collapsed, defaultCollapsed = false, onCollapsedChange, sidebarWidth = 256, collapsedWidth = 64, sidebarLabel = "Sidebar", hideToggle = false, skipLabel = "Skip to content", className, ...props }: AppShellProps) {
  const [c, setC] = useControllable<boolean>(collapsed, defaultCollapsed, onCollapsedChange);
  const uid = React.useId();
  const sideId = `${uid}-side`, mainId = `${uid}-main`;
  const fullyHidden = c && collapsedWidth === 0;
  return (
    <div className={cn("flex h-full min-h-0 w-full bg-background text-foreground", className)} {...props}>
      <a href={`#${mainId}`} className="sr-only z-50 rounded-md bg-card px-3 py-2 text-sm focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus-visible:outline-2 focus-visible:outline-ring">{skipLabel}</a>
      <aside id={sideId} aria-label={sidebarLabel} data-collapsed={c || undefined} className="shrink-0 overflow-x-hidden overflow-y-auto border-r border-border bg-card text-card-foreground transition-[width] duration-200 motion-reduce:transition-none" style={{ width: c ? collapsedWidth : sidebarWidth, visibility: fullyHidden ? "hidden" : undefined }}>
        {typeof sidebar === "function" ? sidebar({ collapsed: c }) : sidebar}
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 shrink-0 items-center gap-2 border-b border-border px-3">
          {!hideToggle && (
            <button type="button" aria-label={c ? "Expand sidebar" : "Collapse sidebar"} aria-expanded={!c} aria-controls={sideId} onClick={() => setC(!c)} className="inline-flex size-11 items-center justify-center rounded-lg hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring">
              <svg aria-hidden viewBox="0 0 20 20" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round"><rect x="2.5" y="3.5" width="15" height="13" rx="2" /><path d="M8 3.5v13" /></svg>
            </button>
          )}
          {topbar}
        </header>
        <main id={mainId} tabIndex={-1} className="min-h-0 flex-1 overflow-auto focus:outline-none">{children}</main>
      </div>
    </div>
  );
}
