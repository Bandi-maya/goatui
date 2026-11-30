import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import {
  StepperRail, JournalStepper, PulseDotStepper, SegmentStepper, RingStepper,
  AlternatingTimeline, ScrubTimeline, BranchTimeline, FlagTimeline, LiveFeedTimeline,
  WindowPager, FolioPager, ChapterPager,
  FolderTabsTrail, HistoryPillTrail, ArrowSegmentTrail, RouteTrail,
  InkNav, ViewSwitcher, BadgeRailNav, FadePillStrip, DrawerSidebar, CommandSidebar, DualSidebar,
} from "../src";

const steps = [{ id: "a", label: "Cart", content: "Cart body" }, { id: "b", label: "Ship", content: "Ship body" }, { id: "c", label: "Pay", content: "Pay body" }];
const events = [{ id: "e1", title: "Kickoff", date: "Jan 1", description: "Started" }, { id: "e2", title: "Beta", date: "Feb 1" }, { id: "e3", title: "Launch", date: "Mar 1" }];
const trail = [{ id: "h", label: "Home" }, { id: "d", label: "Docs" }, { id: "p", label: "Page" }, { id: "x", label: "Deep" }, { id: "y", label: "Deeper" }];
const nav = [{ id: "home", label: "Home" }, { id: "inbox", label: "Inbox", badge: 4 }, { id: "off", label: "Off", disabled: true }, { id: "set", label: "Settings" }];

describe("steppers", () => {
  it("StepperRail lets you go back but not skip ahead, and marks completed steps", () => {
    const onCurrentChange = vi.fn();
    render(<StepperRail steps={steps} defaultCurrent={1} onCurrentChange={onCurrentChange} />);
    expect(screen.getByRole("button", { name: "Step 1: Cart, completed" })).toBeEnabled();
    expect(screen.getByRole("button", { name: "Step 3: Pay" })).toBeDisabled();
    expect(screen.getByRole("button", { name: /Step 2: Ship/ })).toHaveAttribute("aria-current", "step");
    fireEvent.click(screen.getByRole("button", { name: "Step 1: Cart, completed" }));
    expect(onCurrentChange).toHaveBeenCalledWith(0);
  });
  it("StepperRail is controlled and forwards className", () => {
    const { container } = render(<StepperRail steps={steps} current={2} className="custom" />);
    expect(screen.getByRole("button", { name: /Step 3: Pay/ })).toHaveAttribute("aria-current", "step");
    expect(container.querySelector(".custom")).not.toBeNull();
  });
  it("JournalStepper shows only the active step content and blocks later steps", () => {
    render(<JournalStepper steps={steps} defaultCurrent={1} />);
    expect(screen.getByText("Ship body")).toBeInTheDocument();
    expect(screen.queryByText("Cart body")).toBeNull();
    expect(screen.getByRole("button", { name: "Pay" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Cart" }));
    expect(screen.getByText("Cart body")).toBeInTheDocument();
  });
  it("PulseDotStepper marks the current dot and reports clicks", () => {
    const onCurrentChange = vi.fn();
    render(<PulseDotStepper steps={steps} onCurrentChange={onCurrentChange} />);
    expect(screen.getByRole("button", { name: "Cart" })).toHaveAttribute("aria-current", "step");
    fireEvent.click(screen.getByRole("button", { name: "Pay" }));
    expect(onCurrentChange).toHaveBeenCalledWith(2);
  });
  it("SegmentStepper labels segments with their position", () => {
    const onCurrentChange = vi.fn();
    render(<SegmentStepper steps={steps} defaultCurrent={1} onCurrentChange={onCurrentChange} />);
    expect(screen.getByRole("button", { name: "2 of 3: Ship" })).toHaveAttribute("aria-current", "step");
    fireEvent.click(screen.getByRole("button", { name: "3 of 3: Pay" }));
    expect(onCurrentChange).toHaveBeenCalledWith(2);
  });
  it("RingStepper steps with chevrons and disables at the ends", () => {
    render(<RingStepper steps={steps} />);
    expect(screen.getByRole("button", { name: "Previous step" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Next step" }));
    fireEvent.click(screen.getByRole("button", { name: "Next step" }));
    expect(screen.getByRole("button", { name: "Next step" })).toBeDisabled();
    expect(screen.getAllByText("Pay").length).toBeGreaterThan(0);
  });
});

describe("timelines", () => {
  it("AlternatingTimeline renders every event with date and description", () => {
    render(<AlternatingTimeline events={events} />);
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
    expect(screen.getByText("Started")).toBeInTheDocument();
    expect(screen.getByText("Mar 1")).toBeInTheDocument();
  });
  it("FlagTimeline renders each event and handles an empty list", () => {
    const { unmount } = render(<FlagTimeline events={events} />);
    expect(screen.getByText("Launch")).toBeInTheDocument();
    unmount();
    render(<FlagTimeline events={[]} />);
    expect(screen.queryByText("Launch")).toBeNull();
  });
  it("ScrubTimeline moves through events with the range input", () => {
    const onIndexChange = vi.fn();
    render(<ScrubTimeline events={events} onIndexChange={onIndexChange} />);
    const r = screen.getByLabelText("Timeline position");
    fireEvent.change(r, { target: { value: "2" } });
    expect(onIndexChange).toHaveBeenCalledWith(2);
    expect(screen.getAllByText("Launch").length).toBeGreaterThan(0);
  });
  it("BranchTimeline shows commit messages", () => {
    render(<BranchTimeline commits={[{ id: "1", message: "Merge it", branch: "main" }, { id: "2", message: "Work", branch: "feat" }, { id: "3", message: "Init", branch: "main" }] as never} />);
    expect(screen.getByText("Merge it")).toBeInTheDocument();
    expect(screen.getByText("Init")).toBeInTheDocument();
  });
  it("LiveFeedTimeline shows new events and toggles the live node", () => {
    const { rerender, container } = render(<LiveFeedTimeline events={events} />);
    expect(screen.getByText("Kickoff")).toBeInTheDocument();
    rerender(<LiveFeedTimeline events={[{ id: "n", title: "Fresh", date: "now" }, ...events]} live={false} />);
    expect(screen.getByText("Fresh")).toBeInTheDocument();
    expect(container.querySelector(".animate-ping")).toBeNull();
  });
});

describe("pagers", () => {
  it("WindowPager moves, disables ends and marks the page", () => {
    const onPageChange = vi.fn();
    render(<WindowPager pageCount={20} defaultPage={1} onPageChange={onPageChange} />);
    expect(screen.getByRole("button", { name: "Previous page" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Next page" }));
    expect(onPageChange).toHaveBeenCalledWith(2);
    expect(screen.getByRole("button", { name: "Page 2" })).toHaveAttribute("aria-current", "page");
  });
  it("WindowPager never exceeds the last page", () => {
    render(<WindowPager pageCount={3} defaultPage={3} />);
    expect(screen.getByRole("button", { name: "Next page" })).toBeDisabled();
    expect(screen.queryByRole("button", { name: "Page 4" })).toBeNull();
  });
  it("FolioPager steps within bounds and is controlled", () => {
    const onPageChange = vi.fn();
    const { rerender } = render(<FolioPager pageCount={3} page={3} onPageChange={onPageChange} />);
    expect(screen.getByRole("button", { name: "Next page" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Previous page" }));
    expect(onPageChange).toHaveBeenCalledWith(2);
    rerender(<FolioPager pageCount={3} page={1} />);
    expect(screen.getByRole("button", { name: "Previous page" })).toBeDisabled();
  });
  it("ChapterPager marks the current chapter", () => {
    const onIndexChange = vi.fn();
    render(<ChapterPager chapters={[{ id: "a", label: "Intro" }, { id: "b", label: "Body" }] as never} onIndexChange={onIndexChange} />);
    expect(screen.getByRole("button", { name: /Intro/ })).toHaveAttribute("aria-current", "page");
    fireEvent.click(screen.getByRole("button", { name: /Body/ }));
    expect(onIndexChange).toHaveBeenCalledWith(1);
  });
});

describe("trails", () => {
  it("FolderTabsTrail defaults to the last item and reports clicks", () => {
    const onValueChange = vi.fn();
    render(<FolderTabsTrail items={trail} onValueChange={onValueChange} />);
    expect(screen.getByRole("button", { name: "Deeper" })).toHaveAttribute("aria-current", "page");
    fireEvent.click(screen.getByRole("button", { name: "Docs" }));
    expect(onValueChange).toHaveBeenCalledWith("d");
  });
  it("HistoryPillTrail folds older entries into a drawer", () => {
    const onSelect = vi.fn();
    render(<HistoryPillTrail items={trail} maxVisible={2} onSelect={onSelect} />);
    expect(screen.getByRole("button", { name: "3 earlier pages" })).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(screen.getByRole("button", { name: "3 earlier pages" }));
    expect(screen.getByRole("button", { name: "3 earlier pages" })).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(screen.getByRole("button", { name: "Deeper" }));
    expect(onSelect).toHaveBeenCalledWith("y");
  });
  it("ArrowSegmentTrail marks the current segment (default last) and selects", () => {
    const onSelect = vi.fn();
    render(<ArrowSegmentTrail items={trail} onSelect={onSelect} />);
    expect(screen.getByRole("button", { name: /Deeper/ })).toHaveAttribute("aria-current", "step");
    fireEvent.click(screen.getByRole("button", { name: /Home/ }));
    expect(onSelect).toHaveBeenCalledWith("h", 0);
  });
  it("RouteTrail marks the last pin as current", () => {
    const onSelect = vi.fn();
    render(<RouteTrail items={trail} onSelect={onSelect} />);
    expect(screen.getByRole("button", { name: "Deeper" })).toHaveAttribute("aria-current", "page");
    fireEvent.click(screen.getByRole("button", { name: "Home" }));
    expect(onSelect).toHaveBeenCalledWith("h");
  });
});

describe("navs", () => {
  it("InkNav selects, skips disabled and renders links for href items", () => {
    const onValueChange = vi.fn();
    render(<InkNav items={[...nav, { id: "docs", label: "Docs", href: "/docs" }]} onValueChange={onValueChange} />);
    expect(screen.getByRole("button", { name: "Home" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("button", { name: "Off" })).toBeDisabled();
    expect(screen.getByRole("link", { name: "Docs" })).toHaveAttribute("href", "/docs");
    fireEvent.click(screen.getByRole("button", { name: "Settings" }));
    expect(onValueChange).toHaveBeenCalledWith("set");
  });
  it("BadgeRailNav shows badges and is controlled", () => {
    render(<BadgeRailNav items={nav} value="inbox" />);
    expect(screen.getByText("4")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Inbox/ })).toHaveAttribute("aria-current", "page");
    fireEvent.click(screen.getByRole("button", { name: /Home/ }));
    expect(screen.getByRole("button", { name: /Inbox/ })).toHaveAttribute("aria-current", "page");
  });
  it("FadePillStrip marks the active pill and reports picks", () => {
    const onValueChange = vi.fn();
    render(<FadePillStrip items={nav} onValueChange={onValueChange} />);
    expect(screen.getByRole("button", { name: /Home/ })).toHaveAttribute("aria-current", "true");
    fireEvent.click(screen.getByRole("button", { name: /Settings/ }));
    expect(onValueChange).toHaveBeenCalledWith("set");
  });
  it("ViewSwitcher is a tablist and swaps the live preview", async () => {
    const views = [{ id: "list", label: "List", preview: "List view" }, { id: "grid", label: "Grid", preview: "Grid view" }];
    render(<ViewSwitcher views={views as never} />);
    expect(screen.getByRole("tab", { name: "List" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tabpanel")).toHaveTextContent("List view");
    fireEvent.click(screen.getByRole("tab", { name: "Grid" }));
    expect(screen.getByRole("tab", { name: "Grid" })).toHaveAttribute("aria-selected", "true");
    await waitFor(() => expect(screen.getByRole("tabpanel")).toHaveTextContent("Grid view"));
  });
});

describe("sidebars", () => {
  it("DrawerSidebar renders a modal dialog only when open and closes on Escape and item pick", () => {
    const onOpenChange = vi.fn();
    const onValueChange = vi.fn();
    const { rerender } = render(<DrawerSidebar items={nav} open={false} onOpenChange={onOpenChange} />);
    expect(screen.queryByRole("dialog")).toBeNull();
    rerender(<DrawerSidebar items={nav} open onOpenChange={onOpenChange} onValueChange={onValueChange} />);
    expect(screen.getByRole("dialog")).toHaveAttribute("aria-modal", "true");
    fireEvent.click(screen.getByRole("button", { name: /Settings/ }));
    expect(onValueChange).toHaveBeenCalledWith("set");
    expect(onOpenChange).toHaveBeenCalledWith(false);
    onOpenChange.mockClear();
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });
  it("CommandSidebar filters by text, shows empty state and picks with the keyboard", () => {
    const onValueChange = vi.fn();
    render(<CommandSidebar items={nav} onValueChange={onValueChange} />);
    const box = screen.getByRole("combobox");
    fireEvent.change(box, { target: { value: "set" } });
    expect(screen.getAllByRole("option")).toHaveLength(1);
    fireEvent.keyDown(box, { key: "Enter" });
    expect(onValueChange).toHaveBeenCalledWith("set");
    fireEvent.change(box, { target: { value: "zzz" } });
    expect(screen.queryAllByRole("option")).toHaveLength(0);
  });
  it("DualSidebar swaps the panel when the group changes", async () => {
    const groups = [{ id: "g1", label: "Main", icon: <i />, items: [{ id: "p1", label: "Overview" }] }, { id: "g2", label: "Admin", icon: <i />, items: [{ id: "p2", label: "Billing" }] }];
    const onGroupChange = vi.fn();
    render(<DualSidebar groups={groups as never} onGroupChange={onGroupChange} />);
    expect(screen.getByText("Overview")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Admin" }));
    expect(onGroupChange).toHaveBeenCalledWith("g2");
    expect(screen.getByRole("button", { name: "Admin" })).toHaveAttribute("aria-pressed", "true");
    await waitFor(() => expect(screen.getByText("Billing")).toBeInTheDocument());
  });
});
