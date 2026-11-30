import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ActionMenu } from "../src/components/action-menu";
import { ContextMenuArea } from "../src/components/context-menu-area";
import { MenuList } from "../src/components/menu-list";
import { CommandDialog } from "../src/components/command-dialog";
import { RadialMenu } from "../src/components/radial-menu";
import type { MenuEntry } from "../src/lib/menu-core";

const entries: MenuEntry[] = [
  { type: "label", label: "File" },
  { id: "new", label: "New", shortcut: "Ctrl N" },
  { id: "pin", label: "Pinned", checked: true },
  { id: "off", label: "Archive", disabled: true },
  { type: "separator" },
  { id: "del", label: "Delete", danger: true },
];

describe("ActionMenu", () => {
  it("opens, selects an item and closes", async () => {
    const user = userEvent.setup();
    const fn = vi.fn();
    render(<ActionMenu trigger={<button>Actions</button>} entries={entries} onSelect={fn} />);
    await user.click(screen.getByRole("button", { name: "Actions" }));
    expect(screen.getByRole("menu")).toBeInTheDocument();
    expect(screen.getByText("Ctrl N")).toBeInTheDocument();
    await user.click(screen.getByRole("menuitem", { name: /New/ }));
    expect(fn).toHaveBeenCalledWith("new", expect.objectContaining({ id: "new" }));
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
  });
  it("renders checkable items and ignores disabled ones", async () => {
    const user = userEvent.setup();
    const fn = vi.fn();
    render(<ActionMenu trigger={<button>Actions</button>} entries={entries} onSelect={fn} defaultOpen />);
    expect(screen.getByRole("menuitemcheckbox", { name: /Pinned/ })).toHaveAttribute("aria-checked", "true");
    expect(screen.getByRole("menuitem", { name: /Archive/ })).toHaveAttribute("aria-disabled", "true");
    await user.click(screen.getByRole("menuitem", { name: /Archive/ }));
    expect(fn).not.toHaveBeenCalled();
  });
  it("opens a submenu with the keyboard", async () => {
    const user = userEvent.setup();
    const fn = vi.fn();
    render(
      <ActionMenu
        trigger={<button>More</button>}
        onSelect={fn}
        defaultOpen
        entries={[{ id: "share", label: "Share", children: [{ id: "mail", label: "Email" }] }]}
      />
    );
    const sub = screen.getByRole("menuitem", { name: /Share/ });
    sub.focus();
    await user.keyboard("{ArrowRight}");
    await user.click(await screen.findByRole("menuitem", { name: "Email" }));
    expect(fn).toHaveBeenCalledWith("mail", expect.anything());
  });
});

describe("ContextMenuArea", () => {
  it("opens on right click, runs an item and closes", async () => {
    const user = userEvent.setup();
    const fn = vi.fn();
    render(<ContextMenuArea entries={entries} onSelect={fn}><div>Surface</div></ContextMenuArea>);
    expect(screen.queryByRole("menu")).toBeNull();
    fireEvent.contextMenu(screen.getByText("Surface"), { clientX: 40, clientY: 50 });
    const menu = screen.getByRole("menu", { name: "Context menu" });
    expect(menu).toHaveStyle({ left: "40px", top: "50px" });
    expect(screen.getByRole("menuitem", { name: /New/ })).toHaveFocus();
    await user.click(screen.getByRole("menuitem", { name: /Delete/ }));
    expect(fn).toHaveBeenCalledWith("del", expect.anything());
    expect(screen.queryByRole("menu")).toBeNull();
  });
  it("closes with Escape and does nothing when disabled", async () => {
    const user = userEvent.setup();
    const { rerender } = render(<ContextMenuArea entries={entries}><div>Surface</div></ContextMenuArea>);
    fireEvent.contextMenu(screen.getByText("Surface"));
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("menu")).toBeNull();
    rerender(<ContextMenuArea entries={entries} disabled><div>Surface</div></ContextMenuArea>);
    fireEvent.contextMenu(screen.getByText("Surface"));
    expect(screen.queryByRole("menu")).toBeNull();
  });
  it("opens from the keyboard", () => {
    render(<ContextMenuArea entries={entries} tabIndex={0}><div>Surface</div></ContextMenuArea>);
    fireEvent.keyDown(screen.getByText("Surface").parentElement as HTMLElement, { key: "F10", shiftKey: true });
    expect(screen.getByRole("menu")).toBeInTheDocument();
  });
});

describe("MenuList", () => {
  it("moves focus with arrows, skips disabled and wraps", async () => {
    const user = userEvent.setup();
    render(<MenuList entries={entries} label="Files" />);
    expect(screen.getByRole("menu", { name: "Files" })).toBeInTheDocument();
    screen.getByRole("menuitem", { name: /New/ }).focus();
    await user.keyboard("{ArrowDown}");
    expect(screen.getByRole("menuitemcheckbox", { name: /Pinned/ })).toHaveFocus();
    await user.keyboard("{ArrowDown}");
    expect(screen.getByRole("menuitem", { name: /Delete/ })).toHaveFocus();
    await user.keyboard("{ArrowDown}");
    expect(screen.getByRole("menuitem", { name: /New/ })).toHaveFocus();
    await user.keyboard("{End}");
    expect(screen.getByRole("menuitem", { name: /Delete/ })).toHaveFocus();
  });
});

const cmds = [
  { id: "open", label: "Open file", group: "File", shortcut: "Ctrl O" },
  { id: "save", label: "Save file", group: "File", keywords: ["write"] },
  { id: "theme", label: "Toggle theme", group: "View" },
  { id: "lock", label: "Lock", disabled: true },
];

describe("CommandDialog", () => {
  it("filters by label and keyword, navigates with arrows and runs on Enter", async () => {
    const user = userEvent.setup();
    const fn = vi.fn();
    render(<CommandDialog items={cmds} defaultOpen onSelect={fn} />);
    expect(screen.getAllByRole("option")).toHaveLength(4);
    await user.type(screen.getByRole("combobox"), "write");
    expect(screen.getAllByRole("option")).toHaveLength(1);
    await user.clear(screen.getByRole("combobox"));
    await user.keyboard("{ArrowDown}{Enter}");
    expect(fn).toHaveBeenCalledWith(expect.objectContaining({ id: "save" }));
    await waitFor(() => expect(screen.queryByRole("combobox")).toBeNull());
  });
  it("shows empty text, and never runs disabled items", async () => {
    const user = userEvent.setup();
    const fn = vi.fn();
    render(<CommandDialog items={cmds} defaultOpen onSelect={fn} emptyText="Nothing" />);
    await user.click(screen.getByRole("option", { name: /Lock/ }));
    expect(fn).not.toHaveBeenCalled();
    await user.type(screen.getByRole("combobox"), "zzzz");
    expect(screen.getByText("Nothing")).toBeInTheDocument();
  });
  it("toggles with Ctrl+K and reports the change", async () => {
    const fn = vi.fn();
    render(<CommandDialog items={cmds} onOpenChange={fn} />);
    expect(screen.queryByRole("combobox")).toBeNull();
    fireEvent.keyDown(document, { key: "k", ctrlKey: true });
    expect(await screen.findByRole("combobox")).toBeInTheDocument();
    expect(fn).toHaveBeenCalledWith(true);
  });
});

describe("CommandDialog trigger", () => {
  it("opens from the trigger element", async () => {
    const user = userEvent.setup();
    render(<CommandDialog items={cmds} trigger={<button>Open it</button>} />);
    await user.click(screen.getByRole("button", { name: "Open it" }));
    expect(await screen.findByRole("combobox")).toBeInTheDocument();
  });
});

describe("RadialMenu", () => {
  const radial = [
    { id: "a", label: "Photo", icon: "P" },
    { id: "b", label: "Video", icon: "V" },
    { id: "c", label: "File", icon: "F", disabled: true },
  ];
  it("opens from the centre button and selects an item", async () => {
    const user = userEvent.setup();
    const fn = vi.fn();
    const open = vi.fn();
    render(<RadialMenu items={radial} onSelect={fn} onOpenChange={open} />);
    const btn = screen.getByRole("button", { name: "Open menu" });
    expect(btn).toHaveAttribute("aria-expanded", "false");
    await user.click(btn);
    expect(open).toHaveBeenLastCalledWith(true);
    await user.click(screen.getByRole("menuitem", { name: "Video" }));
    expect(fn).toHaveBeenCalledWith("b");
    expect(open).toHaveBeenLastCalledWith(false);
  });
  it("closes on Escape and disables items", async () => {
    const user = userEvent.setup();
    render(<RadialMenu items={radial} defaultOpen />);
    expect(screen.getByRole("menuitem", { name: "File" })).toBeDisabled();
    screen.getByRole("menuitem", { name: "Photo" }).focus();
    await user.keyboard("{Escape}");
    expect(screen.getByRole("button", { name: "Open menu" })).toHaveAttribute("aria-expanded", "false");
  });
});
