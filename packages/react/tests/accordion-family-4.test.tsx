import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CompareAccordion } from "../src/components/compare-accordion";
import { ActivityAccordion } from "../src/components/activity-accordion";
import { PaletteAccordion, scoreCommand } from "../src/components/palette-accordion";
import { StatusBoardAccordion } from "../src/components/status-board-accordion";
import { DataRowsAccordion } from "../src/components/data-rows-accordion";
import { NotificationsAccordion } from "../src/components/notifications-accordion";

describe("CompareAccordion", () => {
  const groups = [{ value: "g", title: "Core", rows: [{ label: "Projects", included: [true, true] }, { label: "SSO", included: [false, true] }, { label: "Beta", included: [false, false] }] }];
  it("counts features and labels the check and cross cells", async () => {
    render(<CompareAccordion columns={["Free", "Pro"]} groups={groups} />);
    expect(screen.getByText("2 features")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: /Core/ }));
    expect(screen.getAllByLabelText("Included in Pro")).toHaveLength(2);
    expect(screen.getAllByLabelText("Not in Free")).toHaveLength(2);
  });
});

describe("ActivityAccordion", () => {
  it("shows a live pulse and entries when open", async () => {
    render(<ActivityAccordion days={[{ value: "t", day: "Today", live: true, entries: [{ time: "09:12", text: "Deploy finished" }] }, { value: "y", day: "Yesterday", entries: [] }]} />);
    expect(screen.getByRole("img", { name: "live" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: /Today/ }));
    expect(screen.getByText("Deploy finished")).toBeInTheDocument();
  });
});

describe("PaletteAccordion", () => {
  const commands = [{ id: "1", title: "Open settings", shortcut: "Cmd ," }, { id: "2", title: "New file" }, { id: "3", title: "Sign out" }];
  it("scores in-order letter matches", () => {
    expect(scoreCommand("Open settings", "")).toBe(1);
    expect(scoreCommand("Open settings", "os")).toBeGreaterThan(0);
    expect(scoreCommand("Open settings", "zz")).toBe(0);
    expect(scoreCommand("Open settings", "so")).toBe(0);
    expect(scoreCommand("New file", "fn")).toBe(0);
  });
  it("filters, ranks the best match first and fires onSelect", async () => {
    const onSelect = vi.fn();
    render(<PaletteAccordion commands={commands} onSelect={onSelect} />);
    await userEvent.type(screen.getByRole("textbox", { name: "Filter commands" }), "n");
    const rows = screen.getAllByRole("button");
    expect(rows[0]).toHaveTextContent("New file");
    expect(screen.getByText("best")).toBeInTheDocument();
    await userEvent.click(rows[0]);
    expect(onSelect).toHaveBeenCalledWith(commands[1]);
  });
  it("shows an empty state", async () => {
    render(<PaletteAccordion commands={commands} />);
    await userEvent.type(screen.getByRole("textbox"), "qqq");
    expect(screen.getByText("No commands match.")).toBeInTheDocument();
  });
});

describe("StatusBoardAccordion", () => {
  it("opens several groups and shows counts", async () => {
    const onValueChange = vi.fn();
    render(<StatusBoardAccordion onValueChange={onValueChange} groups={[{ value: "a", title: "Todo", items: ["One", "Two"] }, { value: "b", title: "Done", tone: "muted", items: ["Three"] }]} />);
    expect(screen.getByText("2")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: /Todo/ }));
    await userEvent.click(screen.getByRole("button", { name: /Done/ }));
    expect(screen.getByText("One")).toBeInTheDocument();
    expect(screen.getByText("Three")).toBeInTheDocument();
    expect(onValueChange).toHaveBeenLastCalledWith(["a", "b"]);
  });
});

describe("DataRowsAccordion", () => {
  it("opens a detail grid and shows the delta", async () => {
    render(<DataRowsAccordion rows={[{ value: "r", name: "Homepage", figure: "12,480", delta: "+12%", up: true, cells: [["Bounce", "32%"], ["Time", "1:42"], ["Exits", "18%"]] }]} />);
    expect(screen.getByText("+12%")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: /Homepage/ }));
    expect(screen.getByText("1:42")).toBeInTheDocument();
  });
});

describe("NotificationsAccordion", () => {
  const items = [{ id: "1", title: "New comment", unread: true, time: "2m" }, { id: "2", title: "Build passed" }];
  it("marks read and dismisses with callbacks", async () => {
    const onRead = vi.fn();
    const onDismiss = vi.fn();
    render(<NotificationsAccordion items={items} onRead={onRead} onDismiss={onDismiss} />);
    await userEvent.click(screen.getByRole("button", { name: "Mark read: New comment" }));
    expect(onRead).toHaveBeenCalledWith(items[0]);
    await userEvent.click(screen.getByRole("button", { name: "Dismiss: Build passed" }));
    expect(onDismiss).toHaveBeenCalledWith(items[1]);
  });
  it("shows the empty state when the last card is dismissed", async () => {
    render(<NotificationsAccordion items={[items[1]]} />);
    await userEvent.click(screen.getByRole("button", { name: "Dismiss: Build passed" }));
    expect(screen.getByText("All caught up.")).toBeInTheDocument();
  });
});
