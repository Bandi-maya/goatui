import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { SwipeDeleteRow } from "../src/components/swipe-delete-row";
import { SwipePager } from "../src/components/swipe-pager";
import { CenterActionNav } from "../src/components/center-action-nav";
import { StoryViewer } from "../src/components/story-viewer";
import { MobileSearch } from "../src/components/mobile-search";
import { SnackbarStack } from "../src/components/snackbar-stack";
import { StepHeader } from "../src/components/step-header";
import { ShareActionsSheet } from "../src/components/share-actions-sheet";
import { DateWheel } from "../src/components/date-wheel";
import { CartBottomBar } from "../src/components/cart-bottom-bar";
import { PullDownMenu } from "../src/components/pull-down-menu";

function ptr(el: Element, type: string, x: number, y = 0) {
  const ev = new Event(type, { bubbles: true });
  Object.assign(ev, { clientX: x, clientY: y });
  fireEvent(el, ev);
}

describe("SwipeDeleteRow", () => {
  it("deletes on a long swipe, with the button, and with the Delete key", () => {
    const onDelete = vi.fn();
    const { container, rerender } = render(<SwipeDeleteRow onDelete={onDelete} className="x">Row</SwipeDeleteRow>);
    expect(container.firstElementChild).toHaveClass("x");
    const row = screen.getByText("Row");
    ptr(row, "pointerdown", 200);
    ptr(row, "pointermove", 140);
    expect(row).toHaveAttribute("data-swiping", "true");
    ptr(row, "pointerup", 140);
    expect(onDelete).not.toHaveBeenCalled();
    ptr(row, "pointerdown", 200);
    ptr(row, "pointermove", 60);
    ptr(row, "pointerup", 60);
    expect(onDelete).toHaveBeenCalledTimes(1);
    expect(screen.queryByText("Row")).toBeNull();
    rerender(<div />);
    const two = vi.fn();
    render(<SwipeDeleteRow onDelete={two} deleteLabel="Remove">B</SwipeDeleteRow>);
    fireEvent.click(screen.getByRole("button", { name: "Remove" }));
    expect(two).toHaveBeenCalled();
    const three = vi.fn();
    render(<SwipeDeleteRow onDelete={three}>C</SwipeDeleteRow>);
    fireEvent.keyDown(screen.getByText("C"), { key: "Delete" });
    expect(three).toHaveBeenCalled();
  });
});

describe("SwipePager", () => {
  const tabs = [{ id: "a", label: "A", content: "Page A" }, { id: "b", label: "B", content: "Page B" }, { id: "c", label: "C", content: "Page C" }];
  it("switches by click, arrows and swipe", () => {
    const onValueChange = vi.fn();
    const { container } = render(<SwipePager tabs={tabs} onValueChange={onValueChange} />);
    expect(screen.getByRole("tab", { name: "A" })).toHaveAttribute("aria-selected", "true");
    fireEvent.click(screen.getByRole("tab", { name: "B" }));
    expect(onValueChange).toHaveBeenLastCalledWith("b");
    fireEvent.keyDown(screen.getByRole("tablist"), { key: "ArrowRight" });
    expect(screen.getByRole("tab", { name: "C" })).toHaveAttribute("aria-selected", "true");
    const pages = container.querySelector(".touch-pan-y")!;
    ptr(pages, "pointerdown", 200);
    ptr(pages, "pointerup", 100);
    expect(screen.getByRole("tab", { name: "C" })).toHaveAttribute("aria-selected", "true");
    ptr(pages, "pointerdown", 100);
    ptr(pages, "pointerup", 200);
    expect(screen.getByRole("tab", { name: "B" })).toHaveAttribute("aria-selected", "true");
    expect(container.querySelectorAll('[role="tabpanel"][data-active="true"]')).toHaveLength(1);
  });
});

describe("CenterActionNav", () => {
  it("splits items around a labelled action and marks the current one", () => {
    const onAction = vi.fn();
    const onValueChange = vi.fn();
    render(<CenterActionNav onAction={onAction} onValueChange={onValueChange} items={[{ id: "h", label: "Home", icon: "H" }, { id: "s", label: "Search", icon: "S" }, { id: "i", label: "Inbox", icon: "I" }, { id: "m", label: "Me", icon: "M" }]} />);
    const labels = screen.getAllByRole("button").map((b) => b.getAttribute("aria-label") ?? b.textContent);
    expect(labels).toEqual(["HHome", "SSearch", "Create", "IInbox", "MMe"]);
    expect(screen.getByRole("button", { name: /Home/ })).toHaveAttribute("aria-current", "page");
    fireEvent.click(screen.getByRole("button", { name: /Inbox/ }));
    expect(onValueChange).toHaveBeenCalledWith("i");
    fireEvent.click(screen.getByRole("button", { name: "Create" }));
    expect(onAction).toHaveBeenCalled();
  });
});

describe("StoryViewer", () => {
  const stories = [{ id: "1", content: "One" }, { id: "2", content: "Two", duration: 2 }];
  it("advances by tap, goes back, and completes", () => {
    const onComplete = vi.fn();
    const onClose = vi.fn();
    render(<StoryViewer stories={stories} onComplete={onComplete} onClose={onClose} />);
    expect(screen.getByRole("group", { name: "Story 1 of 2" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Previous story" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Next story" }));
    expect(screen.getByText("Two")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Previous story" }));
    expect(screen.getByText("One")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Next story" }));
    fireEvent.click(screen.getByRole("button", { name: "Next story" }));
    expect(onComplete).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(onClose).toHaveBeenCalled();
  });
  it("auto-advances on a timer unless paused", () => {
    vi.useFakeTimers();
    const onIndexChange = vi.fn();
    const { rerender } = render(<StoryViewer stories={stories} duration={3} paused onIndexChange={onIndexChange} />);
    act(() => { vi.advanceTimersByTime(4000); });
    expect(onIndexChange).not.toHaveBeenCalled();
    rerender(<StoryViewer stories={stories} duration={3} onIndexChange={onIndexChange} />);
    act(() => { vi.advanceTimersByTime(3100); });
    expect(onIndexChange).toHaveBeenCalledWith(1);
    vi.useRealTimers();
  });
});

describe("MobileSearch", () => {
  it("shows recents when focused and empty, picks one, and clears", () => {
    const onSubmit = vi.fn();
    const onClearRecents = vi.fn();
    const onRemoveRecent = vi.fn();
    render(<MobileSearch recents={["shoes", "bags"]} onSubmit={onSubmit} onClearRecents={onClearRecents} onRemoveRecent={onRemoveRecent} />);
    expect(screen.queryByText("shoes")).toBeNull();
    fireEvent.focus(screen.getByRole("searchbox"));
    expect(screen.getByText("shoes")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Remove bags" }));
    expect(onRemoveRecent).toHaveBeenCalledWith("bags");
    fireEvent.click(screen.getByRole("button", { name: "Clear all" }));
    expect(onClearRecents).toHaveBeenCalled();
    fireEvent.click(screen.getByText("shoes"));
    expect(onSubmit).toHaveBeenCalledWith("shoes");
    expect(screen.getByRole("searchbox")).toHaveValue("shoes");
    expect(screen.queryByText("bags")).toBeNull();
  });
  it("submits on Enter and clears the field", () => {
    const onSubmit = vi.fn();
    render(<MobileSearch onSubmit={onSubmit} />);
    const box = screen.getByRole("searchbox");
    fireEvent.change(box, { target: { value: " hats " } });
    fireEvent.keyDown(box, { key: "Enter" });
    expect(onSubmit).toHaveBeenCalledWith("hats");
    fireEvent.click(screen.getByRole("button", { name: "Clear search" }));
    expect(box).toHaveValue("");
  });
});

describe("SnackbarStack", () => {
  it("shows the newest items, runs actions and dismisses", () => {
    const onDismiss = vi.fn();
    const onAction = vi.fn();
    const items = [1, 2, 3, 4].map((n) => ({ id: String(n), message: `Msg ${n}`, actionLabel: n === 4 ? "Undo" : undefined, onAction }));
    render(<SnackbarStack items={items} onDismiss={onDismiss} max={3} position="absolute" />);
    expect(screen.queryByText("Msg 1")).toBeNull();
    expect(screen.getAllByRole("status")).toHaveLength(3);
    fireEvent.click(screen.getByRole("button", { name: "Undo" }));
    expect(onAction).toHaveBeenCalled();
    expect(onDismiss).toHaveBeenCalledWith("4");
    fireEvent.click(screen.getAllByRole("button", { name: "Dismiss" })[0]);
    expect(onDismiss).toHaveBeenCalledWith("2");
  });
});

describe("StepHeader", () => {
  it("shows the step, progress and back", () => {
    const onBack = vi.fn();
    render(<StepHeader steps={["Cart", "Address", "Pay"]} current={1} onBack={onBack} />);
    expect(screen.getByRole("heading", { name: "Address" })).toBeInTheDocument();
    expect(screen.getByText("Step 2 of 3")).toBeInTheDocument();
    const bar = screen.getByRole("progressbar");
    expect(bar).toHaveAttribute("aria-valuenow", "2");
    expect(bar).toHaveAttribute("aria-valuemax", "3");
    fireEvent.click(screen.getByRole("button", { name: "Back" }));
    expect(onBack).toHaveBeenCalled();
  });
});

describe("ShareActionsSheet", () => {
  it("runs a target and closes, and copies the link", () => {
    const onOpenChange = vi.fn();
    const onSelect = vi.fn();
    const onLinkCopy = vi.fn();
    render(<ShareActionsSheet open onOpenChange={onOpenChange} title="Share" link="https://x.test/a" onLinkCopy={onLinkCopy} targets={[{ id: "m", label: "Messages", icon: "M", onSelect }]} />);
    expect(screen.getByRole("dialog", { name: "Share" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Messages/ }));
    expect(onSelect).toHaveBeenCalled();
    expect(onOpenChange).toHaveBeenCalledWith(false);
    fireEvent.click(screen.getByRole("button", { name: "Copy link" }));
    expect(onLinkCopy).toHaveBeenCalledWith("https://x.test/a");
    expect(screen.getByRole("button", { name: "Copied" })).toBeInTheDocument();
  });
});

describe("DateWheel", () => {
  it("changes by keys and clicks and clamps the day", () => {
    const onValueChange = vi.fn();
    render(<DateWheel defaultValue="2024-01-31" onValueChange={onValueChange} />);
    const month = screen.getByRole("listbox", { name: "Month" });
    expect(screen.getByRole("option", { name: "Jan", selected: true })).toBeInTheDocument();
    fireEvent.keyDown(month, { key: "ArrowDown" });
    expect(onValueChange).toHaveBeenLastCalledWith("2024-02-29");
    fireEvent.click(screen.getByRole("option", { name: "2025" }));
    expect(onValueChange).toHaveBeenLastCalledWith("2025-02-28");
    fireEvent.keyDown(screen.getByRole("listbox", { name: "Day" }), { key: "ArrowUp" });
    expect(onValueChange).toHaveBeenLastCalledWith("2025-02-27");
    fireEvent.keyDown(screen.getByRole("listbox", { name: "Year" }), { key: "Home" });
    expect(onValueChange).toHaveBeenLastCalledWith("1990-02-27");
  });
});

describe("CartBottomBar", () => {
  it("hides when empty, shows count and total, expands and checks out", () => {
    const onCtaClick = vi.fn();
    const { container, rerender } = render(<CartBottomBar itemCount={0} total="$0" />);
    expect(container.firstChild).toBeNull();
    rerender(<CartBottomBar itemCount={3} total="$48.00" onCtaClick={onCtaClick}><p>Line items</p></CartBottomBar>);
    expect(screen.getByText(/3 items/)).toBeInTheDocument();
    expect(screen.queryByText("Line items")).toBeNull();
    const toggle = screen.getByRole("button", { name: /3 items/ });
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("Line items")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Checkout" }));
    expect(onCtaClick).toHaveBeenCalled();
  });
});

describe("PullDownMenu", () => {
  const items = [{ id: "a", label: "Edit" }, { id: "b", label: "Archive", disabled: true }, { id: "c", label: "Delete", destructive: true }];
  it("opens, moves with arrows skipping disabled, selects, and closes on Escape and outside click", () => {
    const onSelect = vi.fn();
    render(<div><PullDownMenu label="More" items={items.map((i) => ({ ...i, onSelect: i.id === "c" ? onSelect : undefined }))} /><button>outside</button></div>);
    const trigger = screen.getByRole("button", { name: /More/ });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(trigger);
    expect(screen.getByRole("menu")).toBeInTheDocument();
    const edit = screen.getByRole("menuitem", { name: "Edit" });
    expect(edit).toHaveFocus();
    fireEvent.keyDown(edit, { key: "ArrowDown" });
    expect(screen.getByRole("menuitem", { name: "Delete" })).toHaveFocus();
    expect(screen.getByRole("menuitem", { name: "Delete" })).toHaveAttribute("data-destructive", "true");
    fireEvent.keyDown(screen.getByRole("menuitem", { name: "Delete" }), { key: "Escape" });
    expect(screen.queryByRole("menu")).toBeNull();
    expect(trigger).toHaveFocus();
    fireEvent.click(trigger);
    fireEvent.click(screen.getByRole("menuitem", { name: "Delete" }));
    expect(onSelect).toHaveBeenCalled();
    expect(screen.queryByRole("menu")).toBeNull();
    fireEvent.click(trigger);
    ptr(screen.getByText("outside"), "pointerdown", 0);
    expect(screen.queryByRole("menu")).toBeNull();
  });
});
