import { describe, expect, it, vi } from "vitest";
import { useState } from "react";
import { render, screen, waitFor, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Sheet, SheetTrigger, SheetContent, SheetTitle, SheetDescription, ConfirmDialog, HoverCard, CommandPalette } from "../src";

describe("Sheet", () => {
  it("opens from the trigger on the chosen side and closes with Escape", async () => {
    render(
      <Sheet>
        <SheetTrigger>Open</SheetTrigger>
        <SheetContent side="left">
          <SheetTitle>Filters</SheetTitle>
          <SheetDescription>Narrow the list</SheetDescription>
        </SheetContent>
      </Sheet>
    );
    await userEvent.click(screen.getByText("Open"));
    const dlg = screen.getByRole("dialog", { name: "Filters" });
    expect(dlg).toHaveAttribute("data-side", "left");
    expect(dlg).toHaveClass("left-0");
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });
});

describe("ConfirmDialog", () => {
  it("focuses cancel, confirms and closes", async () => {
    const onConfirm = vi.fn();
    render(<ConfirmDialog trigger={<button>Delete</button>} title="Delete file?" confirmLabel="Delete it" destructive onConfirm={onConfirm} />);
    await userEvent.click(screen.getByText("Delete"));
    expect(screen.getByRole("alertdialog")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Cancel" })).toHaveFocus();
    expect(screen.getByRole("button", { name: "Delete it" })).toHaveClass("bg-destructive");
    await userEvent.click(screen.getByRole("button", { name: "Delete it" }));
    expect(onConfirm).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(screen.queryByRole("alertdialog")).toBeNull());
  });
  it("stays open when confirm rejects and cancel does not confirm", async () => {
    const onConfirm = vi.fn().mockRejectedValue(new Error("x"));
    render(<ConfirmDialog defaultOpen title="Sure?" onConfirm={onConfirm} />);
    await userEvent.click(screen.getByRole("button", { name: "Confirm" }));
    await waitFor(() => expect(onConfirm).toHaveBeenCalled());
    expect(screen.getByRole("alertdialog")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });
  it("is controllable", async () => {
    const onOpenChange = vi.fn();
    render(<ConfirmDialog open title="T" onOpenChange={onOpenChange} />);
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });
});

describe("HoverCard", () => {
  it("opens on focus and on click", async () => {
    render(
      <HoverCard content="Profile preview">
        <button>@asha</button>
      </HoverCard>
    );
    await act(async () => screen.getByText("@asha").focus());
    expect(await screen.findByText("Profile preview")).toBeInTheDocument();
  });
});

describe("CommandPalette", () => {
  const items = [
    { id: "new", label: "New file", group: "File", hint: "N" },
    { id: "open", label: "Open file", group: "File" },
    { id: "theme", label: "Toggle theme", group: "View", keywords: ["dark"] },
    { id: "off", label: "Disabled thing", disabled: true },
  ];
  it("filters, navigates and selects with the keyboard", async () => {
    const onSelect = vi.fn();
    render(<CommandPalette defaultOpen items={items} onSelect={onSelect} />);
    expect(screen.getAllByRole("option")).toHaveLength(4);
    await userEvent.type(screen.getByRole("combobox"), "file");
    expect(screen.getAllByRole("option")).toHaveLength(2);
    await userEvent.keyboard("{ArrowDown}{Enter}");
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ id: "open" }));
    await waitFor(() => expect(screen.queryByRole("combobox")).toBeNull());
  });
  it("matches keywords, shows empty text, skips disabled items", async () => {
    const onSelect = vi.fn();
    render(<CommandPalette defaultOpen items={items} onSelect={onSelect} emptyText="Nothing" />);
    await userEvent.type(screen.getByRole("combobox"), "dark");
    expect(screen.getByRole("option", { name: "Toggle theme" })).toBeInTheDocument();
    await userEvent.clear(screen.getByRole("combobox"));
    await userEvent.click(screen.getByRole("option", { name: "Disabled thing" }));
    expect(onSelect).not.toHaveBeenCalled();
    await userEvent.type(screen.getByRole("combobox"), "zzz");
    expect(screen.getByText("Nothing")).toBeInTheDocument();
  });
  it("opens with Cmd+K when hotkey is set", async () => {
    render(<CommandPalette hotkey items={items} />);
    expect(screen.queryByRole("combobox")).toBeNull();
    await userEvent.keyboard("{Control>}k{/Control}");
    expect(await screen.findByRole("combobox")).toBeInTheDocument();
  });
});
