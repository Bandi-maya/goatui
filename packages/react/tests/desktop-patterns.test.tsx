import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { AppWindowFrame } from "../src/components/app-window-frame";
import { CollapsibleRail } from "../src/components/collapsible-rail";
import { InspectorPanel } from "../src/components/inspector-panel";
import { DocTabStrip } from "../src/components/doc-tab-strip";
import { AppStatusBar } from "../src/components/app-status-bar";
import { DragSplitView } from "../src/components/drag-split-view";
import { GroupedToolbar } from "../src/components/grouped-toolbar";
import { PathBar } from "../src/components/path-bar";
import { ContextInfoPanel } from "../src/components/context-info-panel";
import { AppCommandBar } from "../src/components/app-command-bar";
import { NotificationTray } from "../src/components/notification-tray";
import { PrefsSidebar } from "../src/components/prefs-sidebar";

function ptr(el: Element, type: string, x: number, y = 0) {
  const ev = new Event(type, { bubbles: true });
  Object.assign(ev, { clientX: x, clientY: y, pointerId: 1 });
  fireEvent(el, ev);
}

describe("AppWindowFrame", () => {
  it("renders the title, merges className and only enables controls with handlers", () => {
    const onClose = vi.fn();
    const { container } = render(<AppWindowFrame title="Notes" className="x" onClose={onClose} actions={<b>act</b>}>Body</AppWindowFrame>);
    expect(container.firstElementChild).toHaveClass("x");
    expect(screen.getByRole("heading", { name: "Notes" })).toBeInTheDocument();
    expect(screen.getByText("Body")).toBeInTheDocument();
    expect(screen.getByText("act")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Minimize window" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Close window" }));
    expect(onClose).toHaveBeenCalled();
  });
  it("marks an inactive window", () => {
    const { container } = render(<AppWindowFrame title="T" inactive>b</AppWindowFrame>);
    expect(container.firstElementChild).toHaveAttribute("data-inactive", "true");
  });
});

describe("CollapsibleRail", () => {
  const items = [{ id: "a", label: "Files", icon: "F" }, { id: "b", label: "Search", icon: "S", badge: 120 }];
  it("collapses to icons, keeps accessible names, and marks the current item", () => {
    const onCollapsedChange = vi.fn();
    const onValueChange = vi.fn();
    render(<CollapsibleRail items={items} header="Acme" onCollapsedChange={onCollapsedChange} onValueChange={onValueChange} />);
    const nav = screen.getByRole("navigation", { name: "Sidebar" });
    expect(nav).toHaveAttribute("data-collapsed", "false");
    expect(screen.getByText("Acme")).toBeInTheDocument();
    expect(screen.getByText("99+")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Files" })).toHaveAttribute("aria-current", "page");
    fireEvent.click(screen.getByRole("button", { name: "Search" }));
    expect(onValueChange).toHaveBeenCalledWith("b");
    fireEvent.click(screen.getByRole("button", { name: "Toggle sidebar" }));
    expect(onCollapsedChange).toHaveBeenCalledWith(true);
    expect(nav).toHaveAttribute("data-collapsed", "true");
    expect(screen.queryByText("Acme")).toBeNull();
    expect(screen.getByRole("button", { name: "Files" })).toHaveAttribute("title", "Files");
  });
});

describe("InspectorPanel", () => {
  it("renders sections and rows, closes, and shows the empty state", () => {
    const onClose = vi.fn();
    const { rerender } = render(<InspectorPanel title="report.pdf" onClose={onClose} sections={[{ id: "g", title: "General", rows: [{ label: "Size", value: "2 MB" }] }, { id: "n", title: "Notes", content: "Hello" }]} />);
    expect(screen.getByRole("complementary", { name: "Inspector" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "General" })).toBeInTheDocument();
    expect(screen.getByText("2 MB")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Close inspector" }));
    expect(onClose).toHaveBeenCalled();
    rerender(<InspectorPanel title="x" sections={[]} />);
    expect(screen.getByText("Nothing selected")).toBeInTheDocument();
  });
});

describe("DocTabStrip", () => {
  const tabs = [{ id: "a", label: "a.ts" }, { id: "b", label: "b.ts", dirty: true }, { id: "c", label: "c.ts" }];
  it("selects, closes, shows unsaved, and moves focus with arrows", () => {
    const onValueChange = vi.fn();
    const onClose = vi.fn();
    render(<DocTabStrip tabs={tabs} onValueChange={onValueChange} onClose={onClose} />);
    expect(screen.getByRole("tab", { name: "a.ts" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByLabelText("unsaved")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("tab", { name: /b\.ts/ }));
    expect(onValueChange).toHaveBeenLastCalledWith("b");
    fireEvent.keyDown(screen.getByRole("tab", { name: /b\.ts/ }), { key: "ArrowRight" });
    expect(onValueChange).toHaveBeenLastCalledWith("c");
    fireEvent.click(screen.getByRole("button", { name: "Close c.ts" }));
    expect(onClose).toHaveBeenCalledWith("c");
    fireEvent(screen.getByRole("tab", { name: "a.ts" }).parentElement!, new MouseEvent("auxclick", { bubbles: true, button: 1 }));
    expect(onClose).toHaveBeenCalledWith("a");
  });
  it("reorders with Alt+Arrow and drag and drop, and is not reorderable without the callback", () => {
    const onReorder = vi.fn();
    const { rerender } = render(<DocTabStrip tabs={tabs} onReorder={onReorder} />);
    fireEvent.keyDown(screen.getByRole("tab", { name: "a.ts" }), { key: "ArrowRight", altKey: true });
    expect(onReorder).toHaveBeenLastCalledWith(["b", "a", "c"]);
    fireEvent.keyDown(screen.getByRole("tab", { name: "a.ts" }), { key: "ArrowLeft", altKey: true });
    expect(onReorder).toHaveBeenCalledTimes(1);
    const a = screen.getByRole("tab", { name: "a.ts" }).parentElement!;
    const c = screen.getByRole("tab", { name: "c.ts" }).parentElement!;
    fireEvent.dragStart(c);
    fireEvent.dragOver(a);
    fireEvent.drop(a);
    expect(onReorder).toHaveBeenLastCalledWith(["c", "a", "b"]);
    rerender(<DocTabStrip tabs={tabs} />);
    expect(screen.getByRole("tab", { name: "a.ts" }).parentElement).toHaveAttribute("draggable", "false");
  });
});

describe("AppStatusBar", () => {
  it("renders both sides, with buttons only for clickable items", () => {
    const onClick = vi.fn();
    render(<AppStatusBar start={[{ id: "b", label: "main", onClick }, { id: "c", label: "Ready" }]} end={[{ id: "e", label: "Errors", tone: "destructive" }]} />);
    expect(screen.getByRole("status")).toBeInTheDocument();
    expect(screen.getAllByRole("button")).toHaveLength(1);
    fireEvent.click(screen.getByRole("button", { name: "main" }));
    expect(onClick).toHaveBeenCalled();
    expect(screen.getByText("Errors")).toHaveClass("text-destructive");
  });
});

describe("DragSplitView", () => {
  it("exposes a separator that moves with keys and clamps", () => {
    const onSizeChange = vi.fn();
    render(<DragSplitView start="L" end="R" defaultSize={50} min={20} max={60} onSizeChange={onSizeChange} />);
    const sep = screen.getByRole("separator", { name: "Resize panes" });
    expect(sep).toHaveAttribute("aria-valuenow", "50");
    fireEvent.keyDown(sep, { key: "ArrowRight" });
    expect(onSizeChange).toHaveBeenLastCalledWith(55);
    fireEvent.keyDown(sep, { key: "ArrowRight" });
    expect(onSizeChange).toHaveBeenLastCalledWith(60);
    fireEvent.keyDown(sep, { key: "Home" });
    expect(sep).toHaveAttribute("aria-valuenow", "20");
    fireEvent.keyDown(sep, { key: "End" });
    expect(sep).toHaveAttribute("aria-valuenow", "60");
  });
  it("drags using the container rect and supports the vertical orientation", () => {
    const onSizeChange = vi.fn();
    const { container } = render(<DragSplitView start="T" end="B" orientation="vertical" onSizeChange={onSizeChange} />);
    const root = container.firstElementChild as HTMLElement;
    root.getBoundingClientRect = () => ({ left: 0, top: 0, width: 400, height: 200, right: 400, bottom: 200, x: 0, y: 0, toJSON() {} });
    const sep = screen.getByRole("separator");
    expect(sep).toHaveAttribute("aria-orientation", "horizontal");
    ptr(sep, "pointerdown", 0, 0);
    ptr(sep, "pointermove", 0, 100);
    expect(onSizeChange).toHaveBeenLastCalledWith(50);
    ptr(sep, "pointerup", 0, 100);
    ptr(sep, "pointermove", 0, 20);
    expect(onSizeChange).toHaveBeenCalledTimes(1);
    fireEvent.keyDown(sep, { key: "ArrowDown" });
    expect(onSizeChange).toHaveBeenLastCalledWith(55);
  });
});

describe("GroupedToolbar", () => {
  const groups = [
    { id: "f", label: "Format", buttons: [{ id: "b", label: "Bold", icon: "B", pressed: true }, { id: "i", label: "Italic", icon: "I", pressed: false }] },
    { id: "a", label: "Actions", buttons: [{ id: "u", label: "Undo", icon: "U", disabled: true }, { id: "r", label: "Redo", icon: "R" }] },
  ];
  it("renders groups with separators, toggle state, and arrow navigation skipping disabled", () => {
    const onClick = vi.fn();
    render(<GroupedToolbar groups={groups.map((g) => ({ ...g, buttons: g.buttons.map((b) => ({ ...b, onClick })) }))} />);
    expect(screen.getByRole("toolbar")).toBeInTheDocument();
    expect(screen.getAllByRole("group")).toHaveLength(2);
    expect(screen.getAllByRole("separator")).toHaveLength(1);
    expect(screen.getByRole("button", { name: "Bold" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "Italic" })).toHaveAttribute("aria-pressed", "false");
    screen.getByRole("button", { name: "Italic" }).focus();
    fireEvent.keyDown(screen.getByRole("button", { name: "Italic" }), { key: "ArrowRight" });
    expect(screen.getByRole("button", { name: "Redo" })).toHaveFocus();
    fireEvent.click(screen.getByRole("button", { name: "Redo" }));
    expect(onClick).toHaveBeenCalled();
  });
});

describe("PathBar", () => {
  const segs = ["Home", "Docs", "2026", "Reports", "Q1"].map((l) => ({ id: l, label: l }));
  it("marks the last segment current and navigates", () => {
    const onNavigate = vi.fn();
    render(<PathBar segments={segs.slice(0, 3)} onNavigate={onNavigate} />);
    expect(screen.getByText("2026")).toHaveAttribute("aria-current", "page");
    fireEvent.click(screen.getByRole("button", { name: "Docs" }));
    expect(onNavigate).toHaveBeenCalledWith(segs[1], 1);
  });
  it("folds a long path and expands it", () => {
    render(<PathBar segments={segs} maxVisible={3} />);
    expect(screen.queryByText("Docs")).toBeNull();
    expect(screen.getByText("Home")).toBeInTheDocument();
    expect(screen.getByText("Q1")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Show hidden folders" }));
    expect(screen.getByText("Docs")).toBeInTheDocument();
    expect(screen.getByText("Reports")).toBeInTheDocument();
  });
});

describe("ContextInfoPanel", () => {
  it("opens the first section, toggles others and reports open ids", () => {
    const onOpenChange = vi.fn();
    render(<ContextInfoPanel title="Order 1" subtitle="Paid" onOpenChange={onOpenChange} sections={[{ id: "a", title: "Customer", content: "Asha" }, { id: "b", title: "Items", meta: 3, content: "Shirt" }]} />);
    const a = screen.getByRole("button", { name: /Customer/ });
    const b = screen.getByRole("button", { name: /Items/ });
    expect(a).toHaveAttribute("aria-expanded", "true");
    expect(b).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByText("Shirt")).not.toBeVisible();
    fireEvent.click(b);
    expect(onOpenChange).toHaveBeenLastCalledWith(["a", "b"]);
    expect(screen.getByText("Shirt")).toBeVisible();
    fireEvent.click(a);
    expect(onOpenChange).toHaveBeenLastCalledWith(["b"]);
  });
});

describe("AppCommandBar", () => {
  const mk = (run: () => void) => [{ id: "o", label: "Open file", shortcut: "Ctrl O", onSelect: run }, { id: "s", label: "Save all", keywords: ["write"] }, { id: "d", label: "Disabled", disabled: true }];
  it("filters, moves, runs with Enter and clears", () => {
    const run = vi.fn();
    const onRun = vi.fn();
    render(<AppCommandBar items={mk(run)} onRun={onRun} />);
    const box = screen.getByRole("combobox");
    expect(screen.getAllByRole("option")).toHaveLength(3);
    fireEvent.change(box, { target: { value: "write" } });
    expect(screen.getAllByRole("option")).toHaveLength(1);
    expect(screen.getByRole("option", { name: /Save all/ })).toHaveAttribute("aria-selected", "true");
    fireEvent.change(box, { target: { value: "" } });
    fireEvent.keyDown(box, { key: "Enter" });
    expect(run).toHaveBeenCalledTimes(1);
    expect(onRun).toHaveBeenCalledWith(expect.objectContaining({ id: "o" }));
    fireEvent.keyDown(box, { key: "ArrowDown" });
    expect(box.getAttribute("aria-activedescendant")).toMatch(/-s$/);
  });
  it("does not run disabled items and shows the empty state", () => {
    const onRun = vi.fn();
    render(<AppCommandBar items={mk(() => {})} onRun={onRun} />);
    fireEvent.click(screen.getByRole("option", { name: /Disabled/ }));
    expect(onRun).not.toHaveBeenCalled();
    fireEvent.change(screen.getByRole("combobox"), { target: { value: "zzz" } });
    expect(screen.getByText("No matching commands")).toBeInTheDocument();
  });
});

describe("NotificationTray", () => {
  const items = [{ id: "1", title: "Build passed", body: "main", time: "2m" }, { id: "2", title: "Old", read: true }];
  it("shows the unread count, opens, reads, dismisses and closes with Escape", () => {
    const onRead = vi.fn();
    const onDismiss = vi.fn();
    const onMarkAllRead = vi.fn();
    render(<NotificationTray notifications={items} onRead={onRead} onDismiss={onDismiss} onMarkAllRead={onMarkAllRead} />);
    const bell = screen.getByRole("button", { name: "Notifications, 1 unread" });
    expect(screen.queryByRole("dialog")).toBeNull();
    fireEvent.click(bell);
    const dlg = screen.getByRole("dialog", { name: "Notifications" });
    fireEvent.click(within(dlg).getByText("Build passed"));
    expect(onRead).toHaveBeenCalledWith("1");
    fireEvent.click(within(dlg).getByRole("button", { name: "Dismiss Old" }));
    expect(onDismiss).toHaveBeenCalledWith("2");
    fireEvent.click(within(dlg).getByRole("button", { name: "Mark all read" }));
    expect(onMarkAllRead).toHaveBeenCalled();
    fireEvent.keyDown(dlg, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(bell).toHaveFocus();
  });
  it("closes on an outside press and shows the empty state", () => {
    render(<div><NotificationTray notifications={[]} defaultOpen /><p>outside</p></div>);
    expect(screen.getByText("You are all caught up")).toBeInTheDocument();
    ptr(screen.getByText("outside"), "pointerdown", 0);
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});

describe("PrefsSidebar", () => {
  const panes = [{ id: "g", label: "General", content: <p>General body</p> }, { id: "a", label: "Appearance", content: <p>Appearance body</p> }, { id: "n", label: "Notifications", content: <p>Notif body</p> }];
  it("shows the chosen pane, switches by click and arrows, and wraps", () => {
    const onValueChange = vi.fn();
    render(<PrefsSidebar panes={panes} onValueChange={onValueChange} />);
    expect(screen.getByText("General body")).toBeInTheDocument();
    expect(screen.queryByText("Appearance body")).toBeNull();
    fireEvent.click(screen.getByRole("tab", { name: "Appearance" }));
    expect(onValueChange).toHaveBeenLastCalledWith("a");
    expect(screen.getByText("Appearance body")).toBeInTheDocument();
    fireEvent.keyDown(screen.getByRole("tablist"), { key: "ArrowDown" });
    expect(screen.getByRole("tab", { name: "Notifications" })).toHaveAttribute("aria-selected", "true");
    fireEvent.keyDown(screen.getByRole("tablist"), { key: "ArrowDown" });
    expect(screen.getByRole("tab", { name: "General" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tablist")).toHaveAttribute("aria-orientation", "vertical");
  });
});
