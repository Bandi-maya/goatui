import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { KanbanBoard, type KanbanColumn } from "../src/components/kanban-board";
import { Tilt3D } from "../src/components/tilt-3d";
import { EqualizerTabs } from "../src/components/equalizer-tabs";
import { Drawer } from "../src/components/drawer";
import { NotificationList } from "../src/components/notification-list";

const cols: KanbanColumn[] = [
  { id: "a", title: "A", cards: [{ id: "1", title: "One" }, { id: "2", title: "Two" }] },
  { id: "b", title: "B", cards: [] },
];

describe("KanbanBoard", () => {
  it("moves a card with the keyboard", async () => {
    const onChange = vi.fn();
    render(<KanbanBoard columns={cols} onColumnsChange={onChange} />);
    const card = screen.getByText("One").closest("[data-card]") as HTMLElement;
    card.focus();
    await userEvent.keyboard(" ");
    await userEvent.keyboard("{ArrowRight}");
    expect(onChange).toHaveBeenCalled();
    expect(onChange.mock.calls[0][1]).toMatchObject({ cardId: "1", from: "a", to: "b" });
  });
  it("respects wip limits", async () => {
    const onChange = vi.fn();
    render(<KanbanBoard columns={cols} onColumnsChange={onChange} wipLimits={{ b: 0 }} />);
    const card = screen.getByText("One").closest("[data-card]") as HTMLElement;
    card.focus();
    await userEvent.keyboard(" {ArrowRight}");
    expect(onChange).not.toHaveBeenCalled();
  });
  it("reorders within a column", async () => {
    const onChange = vi.fn();
    render(<KanbanBoard columns={cols} onColumnsChange={onChange} />);
    (screen.getByText("One").closest("[data-card]") as HTMLElement).focus();
    await userEvent.keyboard(" {ArrowDown}");
    expect(onChange.mock.calls[0][0][0].cards.map((c: { id: string }) => c.id)).toEqual(["2", "1"]);
  });
});

describe("Tilt3D", () => {
  it("renders children and can be disabled", () => {
    render(<Tilt3D disabled>hi</Tilt3D>);
    expect(screen.getByText("hi").getAttribute("data-tilt")).toBe("off");
  });
});

describe("EqualizerTabs", () => {
  const items = [{ value: "a", label: "A", content: "pa" }, { value: "b", label: "B", content: "pb" }];
  it("switches tabs by arrow key and shows bars", async () => {
    render(<EqualizerTabs items={items} />);
    expect(screen.getByText("pa")).toBeTruthy();
    screen.getByRole("tab", { name: "A" }).focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByText("pb")).toBeTruthy();
  });
  it("still bars when not playing", () => {
    const { container } = render(<EqualizerTabs items={items} playing={false} />);
    expect(container.querySelector('[data-eq="still"]')).toBeTruthy();
  });
});

describe("Drawer", () => {
  it("opens from trigger and closes with Escape", async () => {
    render(<Drawer side="left" title="Menu" trigger={<button>open</button>}>body</Drawer>);
    await userEvent.click(screen.getByText("open"));
    expect(screen.getByRole("dialog", { name: "Menu" }).getAttribute("data-side")).toBe("left");
    await userEvent.keyboard("{Escape}");
    await vi.waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });
});

describe("NotificationList", () => {
  const items = [{ id: "1", title: "Hello", read: false }, { id: "2", title: "Old", read: true }];
  it("handles open, dismiss and mark all read", () => {
    const o = vi.fn(), d = vi.fn(), m = vi.fn();
    render(<NotificationList items={items} onOpen={o} onDismiss={d} onMarkAllRead={m} />);
    fireEvent.click(screen.getByText("Hello"));
    expect(o).toHaveBeenCalledWith(items[0]);
    fireEvent.click(screen.getByLabelText("Dismiss Old"));
    expect(d).toHaveBeenCalledWith("2");
    fireEvent.click(screen.getByText("Mark all read"));
    expect(m).toHaveBeenCalled();
  });
  it("shows empty text", () => {
    render(<NotificationList items={[]} />);
    expect(screen.getByText("You are all caught up")).toBeTruthy();
  });
});
