"use client";

import * as React from "react";
import { AppCommandBar, AppStatusBar, AppWindowFrame, CollapsibleRail, ContextInfoPanel, DocTabStrip, DragSplitView, GroupedToolbar, InspectorPanel, NotificationTray, PathBar, PrefsSidebar } from "@goatui/react";

function TabStripDemo() {
  const [tabs, setTabs] = React.useState([{ id: "a", label: "index.ts" }, { id: "b", label: "app.tsx", dirty: true }, { id: "c", label: "styles.css" }]);
  const [active, setActive] = React.useState("a");
  return (
    <div className="mx-auto max-w-lg overflow-hidden rounded-lg border border-border">
      <DocTabStrip
        tabs={tabs}
        value={active}
        onValueChange={setActive}
        onClose={(id) => setTabs((l) => l.filter((t) => t.id !== id))}
        onReorder={(ids) => setTabs((l) => ids.map((id) => l.find((t) => t.id === id)!))}
      />
      <p className="p-4 text-sm text-muted-foreground">Open: {tabs.find((t) => t.id === active)?.label ?? "nothing"}. Drag a tab or press Alt+Arrow to reorder.</p>
    </div>
  );
}

function TrayDemo() {
  const [list, setList] = React.useState([
    { id: "1", title: "Build passed", body: "main, 2 minutes ago", time: "2m" },
    { id: "2", title: "New comment from Asha", body: "Can you review the header?", time: "1h" },
    { id: "3", title: "Backup finished", body: "All 214 files saved", time: "Mon", read: true },
  ]);
  return (
    <div className="h-80">
      <NotificationTray
        defaultOpen
        align="start"
        notifications={list}
        onRead={(id) => setList((l) => l.map((n) => (n.id === id ? { ...n, read: true } : n)))}
        onDismiss={(id) => setList((l) => l.filter((n) => n.id !== id))}
        onMarkAllRead={() => setList((l) => l.map((n) => ({ ...n, read: true })))}
        onClearAll={() => setList([])}
      />
    </div>
  );
}

export const DESKTOP_DEMOS: Record<string, () => React.ReactElement> = {
  "app-window-frame": () => <AppWindowFrame className="mx-auto h-48 max-w-lg" title="Untitled note" onClose={() => {}} onMinimize={() => {}} onMaximize={() => {}}><p className="p-4 text-sm text-muted-foreground">Window content goes here.</p></AppWindowFrame>,
  "collapsible-rail": () => <div className="flex h-64 gap-4"><CollapsibleRail header="Acme" items={[{ id: "f", label: "Files", icon: "F" }, { id: "s", label: "Search", icon: "S" }, { id: "i", label: "Inbox", icon: "I", badge: 3 }, { id: "g", label: "Settings", icon: "G" }]} /><CollapsibleRail defaultCollapsed items={[{ id: "f", label: "Files", icon: "F" }, { id: "s", label: "Search", icon: "S" }, { id: "i", label: "Inbox", icon: "I", badge: 3 }]} /></div>,
  "inspector-panel": () => <InspectorPanel className="mx-auto h-72 rounded-lg border" title="report.pdf" onClose={() => {}} sections={[{ id: "g", title: "General", rows: [{ label: "Kind", value: "PDF document" }, { label: "Size", value: "2.4 MB" }, { label: "Modified", value: "Today, 9:41" }] }, { id: "s", title: "Sharing", rows: [{ label: "Owner", value: "Asha Rao" }, { label: "Access", value: "Team" }] }]} />,
  "doc-tab-strip": () => <TabStripDemo />,
  "app-status-bar": () => <AppStatusBar className="mx-auto max-w-lg rounded-md border" start={[{ id: "b", label: "main", onClick: () => {} }, { id: "s", label: "Synced", tone: "success" }]} end={[{ id: "e", label: "2 errors", tone: "destructive" }, { id: "l", label: "Ln 12, Col 4" }, { id: "u", label: "UTF-8", onClick: () => {} }]} />,
  "drag-split-view": () => <DragSplitView className="h-56 rounded-lg border border-border" defaultSize={35} start={<ul className="divide-y divide-border text-sm"><li className="p-3 font-medium">Inbox</li><li className="p-3">Drafts</li><li className="p-3">Sent</li></ul>} end={<p className="p-4 text-sm text-muted-foreground">Drag the divider, or focus it and use the arrow keys.</p>} />,
  "grouped-toolbar": () => <GroupedToolbar className="mx-auto max-w-lg rounded-lg border" groups={[{ id: "f", label: "Format", buttons: [{ id: "b", label: "Bold", icon: "B", pressed: true }, { id: "i", label: "Italic", icon: "I" }, { id: "u", label: "Underline", icon: "U" }] }, { id: "a", label: "Actions", buttons: [{ id: "un", label: "Undo", icon: "↶", disabled: true }, { id: "re", label: "Redo", icon: "↷" }] }]} />,
  "path-bar": () => <div className="grid gap-3"><PathBar segments={["Home", "Documents", "Reports"].map((l) => ({ id: l, label: l }))} /><PathBar segments={["Home", "Documents", "2026", "Reports", "Q1", "Draft"].map((l) => ({ id: l, label: l }))} /></div>,
  "context-info-panel": () => <ContextInfoPanel className="mx-auto" title="Order 1042" subtitle="Paid, ships Friday" sections={[{ id: "c", title: "Customer", content: <p>Asha Rao, asha@example.com</p> }, { id: "i", title: "Items", meta: 3, content: <p>Linen shirt, canvas tote, socks</p> }, { id: "n", title: "Notes", content: <p>Gift wrap requested.</p> }]} />,
  "app-command-bar": () => <AppCommandBar className="mx-auto max-w-md" items={[{ id: "o", label: "Open file", shortcut: "Ctrl O" }, { id: "s", label: "Save all", shortcut: "Ctrl S", keywords: ["write"] }, { id: "t", label: "Toggle sidebar", shortcut: "Ctrl B" }, { id: "d", label: "Delete project", disabled: true }]} />,
  "notification-tray": () => <TrayDemo />,
  "prefs-sidebar": () => <PrefsSidebar className="mx-auto max-w-2xl" panes={[{ id: "g", label: "General", icon: "G", content: <div className="grid gap-2 text-sm"><h3 className="font-semibold">General</h3><label className="flex items-center gap-2"><input type="checkbox" defaultChecked /> Launch at login</label><label className="flex items-center gap-2"><input type="checkbox" /> Check for updates</label></div> }, { id: "a", label: "Appearance", icon: "A", content: <p className="text-sm">Theme and text size.</p> }, { id: "n", label: "Notifications", icon: "N", content: <p className="text-sm">Choose what to be told about.</p> }]} />,
};
