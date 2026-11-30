import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { GlassContextMenu, GlassDrawer, GlassNotificationCenter, GlassSkeleton } from "../src";

beforeEach(() => {
  vi.stubGlobal("ResizeObserver", class { observe() {} disconnect() {} unobserve() {} });
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null as never);
  vi.spyOn(HTMLCanvasElement.prototype, "toDataURL").mockReturnValue("data:image/png;base64,");
});

const items = [{ id: "a", label: "Copy" }, { id: "b", label: "Paste" }, { id: "c", label: "Delete" }];

describe("GlassContextMenu", () => {
  it("opens on right click, moves with arrows, selects, closes on Escape", async () => {
    const onSelect = vi.fn();
    render(<GlassContextMenu data-testid="area" items={[{ ...items[0], onSelect }, items[1], items[2]]}>Area</GlassContextMenu>);
    fireEvent.contextMenu(screen.getByTestId("area"), { clientX: 10, clientY: 10 });
    const first = screen.getAllByRole("menuitem")[0];
    expect(first).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    expect(screen.getAllByRole("menuitem")[1]).toHaveFocus();
    await userEvent.keyboard("{End}");
    expect(screen.getAllByRole("menuitem")[2]).toHaveFocus();
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("menu")).toBeNull();
    fireEvent.contextMenu(screen.getByTestId("area"));
    await userEvent.click(screen.getByRole("menuitem", { name: "Copy" }));
    expect(onSelect).toHaveBeenCalled();
    expect(screen.queryByRole("menu")).toBeNull();
  });
});

describe("GlassDrawer", () => {
  it("opens from the trigger, runs a link and closes", async () => {
    const onSelect = vi.fn();
    render(<GlassDrawer title="Menu" links={[{ id: "h", label: "Home", onSelect }]}><button>Open</button></GlassDrawer>);
    await userEvent.click(screen.getByRole("button", { name: "Open" }));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Home" }));
    expect(onSelect).toHaveBeenCalled();
    expect(screen.queryByRole("dialog")).toBeNull();
  });
  it("closes with Escape", async () => {
    render(<GlassDrawer title="Menu" links={[]} defaultOpen />);
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});

describe("GlassNotificationCenter", () => {
  it("dismisses one and clears all", async () => {
    const onDismiss = vi.fn();
    const onClearAll = vi.fn();
    render(<GlassNotificationCenter items={[{ id: "1", title: "One", time: "1m" }, { id: "2", title: "Two", time: "2m" }]} onDismiss={onDismiss} onClearAll={onClearAll} />);
    await userEvent.click(screen.getByRole("button", { name: "Dismiss One" }));
    expect(onDismiss).toHaveBeenCalledWith("1");
    expect(screen.queryByText("One")).toBeNull();
    await userEvent.click(screen.getByRole("button", { name: "Clear all" }));
    expect(onClearAll).toHaveBeenCalledWith(["2"]);
    expect(screen.getByText("All caught up.")).toBeInTheDocument();
  });
});

describe("GlassSkeleton", () => {
  it("is a busy status region", () => {
    render(<GlassSkeleton label="Loading card" />);
    expect(screen.getByRole("status", { name: "Loading card" })).toHaveAttribute("aria-busy", "true");
  });
});
