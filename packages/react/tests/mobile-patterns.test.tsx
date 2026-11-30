import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { MobileBottomSheet } from "../src/components/mobile-bottom-sheet";
import { MobileActionSheet } from "../src/components/mobile-action-sheet";
import { PullToRefresh } from "../src/components/pull-to-refresh";
import { SwipeCardStack } from "../src/components/swipe-card-stack";
import { AppTabBar } from "../src/components/app-tab-bar";
import { FloatingActionBar } from "../src/components/floating-action-bar";
import { OnboardingSplash } from "../src/components/onboarding-splash";
import { PermissionPromptSheet } from "../src/components/permission-prompt-sheet";
import { OfflineBanner } from "../src/components/offline-banner";
import { ScreenSkeleton } from "../src/components/screen-skeleton";
import { FabSpeedDial } from "../src/components/fab-speed-dial";
import { LargeTitleHeader } from "../src/components/large-title-header";
import { PickerSheet } from "../src/components/picker-sheet";
import { StickyCtaBar } from "../src/components/sticky-cta-bar";
import { PullToRefreshWorker } from "../src/components/pull-to-refresh-worker";
import { OfflineBannerWorker } from "../src/components/offline-banner-worker";
import { FabSpeedDialWorker } from "../src/components/fab-speed-dial-worker";

function ptr(el: Element, type: string, x: number, y: number) {
  const ev = new Event(type, { bubbles: true });
  Object.assign(ev, { clientX: x, clientY: y });
  fireEvent(el, ev);
}

describe("MobileBottomSheet", () => {
  it("renders nothing when closed and a labelled modal dialog when open", () => {
    const { rerender } = render(<MobileBottomSheet open={false} onOpenChange={() => {}} title="Filters">x</MobileBottomSheet>);
    expect(screen.queryByRole("dialog")).toBeNull();
    rerender(<MobileBottomSheet open onOpenChange={() => {}} title="Filters" className="x">content</MobileBottomSheet>);
    const d = screen.getByRole("dialog", { name: "Filters" });
    expect(d).toHaveAttribute("aria-modal", "true");
    expect(d).toHaveClass("x");
    expect(d).toHaveFocus();
    expect(screen.getByText("content")).toBeInTheDocument();
  });
  it("steps snap points with the handle and closes on Escape, backdrop and drag", () => {
    const onOpenChange = vi.fn();
    const { container } = render(<MobileBottomSheet open onOpenChange={onOpenChange} title="T" snapPoints={[40, 80]}>c</MobileBottomSheet>);
    const d = screen.getByRole("dialog");
    expect(d.style.height).toBe("40%");
    fireEvent.click(screen.getByRole("button", { name: "Resize sheet" }));
    expect(d.style.height).toBe("80%");
    fireEvent.keyDown(screen.getByRole("button", { name: "Resize sheet" }), { key: "ArrowDown" });
    expect(d.style.height).toBe("40%");
    fireEvent.keyDown(d, { key: "Escape" });
    expect(onOpenChange).toHaveBeenLastCalledWith(false);
    onOpenChange.mockClear();
    fireEvent.click(container.querySelector("[data-backdrop]")!);
    expect(onOpenChange).toHaveBeenCalledWith(false);
    onOpenChange.mockClear();
    const h = screen.getByRole("button", { name: "Resize sheet" });
    ptr(h, "pointerdown", 0, 0);
    ptr(h, "pointermove", 0, 120);
    ptr(h, "pointerup", 0, 120);
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });
});

describe("MobileActionSheet", () => {
  it("runs the chosen action then closes, marks destructive, and cancels", () => {
    const onOpenChange = vi.fn();
    const del = vi.fn();
    render(<MobileActionSheet open onOpenChange={onOpenChange} title="Photo" actions={[{ id: "s", label: "Share" }, { id: "d", label: "Delete", destructive: true, onSelect: del }]} />);
    expect(screen.getByRole("dialog", { name: "Photo" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Delete" })).toHaveAttribute("data-destructive", "true");
    fireEvent.click(screen.getByRole("button", { name: "Delete" }));
    expect(del).toHaveBeenCalled();
    expect(onOpenChange).toHaveBeenCalledWith(false);
    onOpenChange.mockClear();
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });
});


describe("SwipeCardStack", () => {
  const cards = [{ id: "a", content: "Card A" }, { id: "b", content: "Card B" }];
  it("swipes by button, key and drag, then reports empty", () => {
    const onSwipe = vi.fn();
    const onEmpty = vi.fn();
    const { container } = render(<SwipeCardStack cards={cards} onSwipe={onSwipe} onEmpty={onEmpty} />);
    expect(container.querySelectorAll("[data-depth]")).toHaveLength(2);
    fireEvent.click(screen.getByRole("button", { name: "Like" }));
    expect(onSwipe).toHaveBeenLastCalledWith(cards[0], "right");
    const top = container.querySelector('[data-depth="0"]')!;
    expect(top).toHaveTextContent("Card B");
    ptr(top, "pointerdown", 0, 0);
    ptr(top, "pointermove", -150, 0);
    ptr(top, "pointerup", -150, 0);
    expect(onSwipe).toHaveBeenLastCalledWith(cards[1], "left");
    expect(onEmpty).toHaveBeenCalledTimes(1);
    expect(screen.getByText("No more cards")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Skip" })).toBeDisabled();
  });
  it("arrow keys swipe and a short drag springs back", () => {
    const onSwipe = vi.fn();
    const { container } = render(<SwipeCardStack cards={cards} onSwipe={onSwipe} />);
    const top = container.querySelector('[data-depth="0"]')!;
    ptr(top, "pointerdown", 0, 0);
    ptr(top, "pointermove", 30, 0);
    ptr(top, "pointerup", 30, 0);
    expect(onSwipe).not.toHaveBeenCalled();
    fireEvent.keyDown(screen.getByRole("group"), { key: "ArrowLeft" });
    expect(onSwipe).toHaveBeenCalledWith(cards[0], "left");
  });
});

describe("AppTabBar", () => {
  it("marks the current tab, switches, and shows badges", () => {
    const onValueChange = vi.fn();
    render(<AppTabBar defaultValue="home" onValueChange={onValueChange} items={[{ id: "home", label: "Home", icon: "H" }, { id: "inbox", label: "Inbox", icon: "I", badge: 120 }]} />);
    expect(screen.getByRole("button", { name: "Home" })).toHaveAttribute("aria-current", "page");
    fireEvent.click(screen.getByRole("button", { name: /Inbox/ }));
    expect(onValueChange).toHaveBeenCalledWith("inbox");
    expect(screen.getByRole("button", { name: /Inbox/ })).toHaveAttribute("aria-current", "page");
    expect(screen.getByText("99+")).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: "Primary" })).toBeInTheDocument();
  });
});

describe("FloatingActionBar", () => {
  it("hides when not visible and runs actions", () => {
    const onSelect = vi.fn();
    const onDismiss = vi.fn();
    const { rerender } = render(<FloatingActionBar visible={false} actions={[]} />);
    expect(screen.queryByRole("toolbar")).toBeNull();
    rerender(<FloatingActionBar visible summary="3 selected" actions={[{ id: "d", label: "Delete", destructive: true, onSelect }]} onDismiss={onDismiss} />);
    expect(screen.getByRole("toolbar")).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("3 selected");
    fireEvent.click(screen.getByRole("button", { name: "Delete" }));
    expect(onSelect).toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Clear selection" }));
    expect(onDismiss).toHaveBeenCalled();
  });
});

describe("OnboardingSplash", () => {
  const slides = [{ id: "1", title: "One" }, { id: "2", title: "Two" }, { id: "3", title: "Three", description: "Done" }];
  it("moves through slides, finishes on the last, and skip finishes early", () => {
    const onFinish = vi.fn();
    const onIndexChange = vi.fn();
    render(<OnboardingSplash slides={slides} onFinish={onFinish} onIndexChange={onIndexChange} />);
    expect(screen.getByRole("heading", { name: "One" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(onIndexChange).toHaveBeenCalledWith(1);
    fireEvent.click(screen.getByRole("button", { name: "Slide 3 of 3" }));
    expect(screen.getByRole("heading", { name: "Three" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Skip" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Get started" }));
    expect(onFinish).toHaveBeenCalledTimes(1);
  });
  it("Skip calls onFinish", () => {
    const onFinish = vi.fn();
    render(<OnboardingSplash slides={slides} onFinish={onFinish} />);
    fireEvent.click(screen.getByRole("button", { name: "Skip" }));
    expect(onFinish).toHaveBeenCalled();
  });
});

describe("PermissionPromptSheet", () => {
  it("allows and declines, closing the sheet each time", () => {
    const onAllow = vi.fn();
    const onDeny = vi.fn();
    const onOpenChange = vi.fn();
    render(<PermissionPromptSheet open onOpenChange={onOpenChange} permission="Notifications" reason="So you do not miss replies." benefits={["Replies", "Reminders"]} onAllow={onAllow} onDeny={onDeny} />);
    expect(screen.getByRole("dialog", { name: "Allow Notifications?" })).toBeInTheDocument();
    expect(screen.getByText("Reminders")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Allow" }));
    expect(onAllow).toHaveBeenCalled();
    expect(onOpenChange).toHaveBeenCalledWith(false);
    fireEvent.click(screen.getByRole("button", { name: "Not now" }));
    expect(onDeny).toHaveBeenCalled();
  });
});


describe("ScreenSkeleton", () => {
  it("is busy with one status message and draws the requested rows", () => {
    const { container, rerender } = render(<ScreenSkeleton count={3} label="Loading feed" />);
    expect(container.firstElementChild).toHaveAttribute("aria-busy", "true");
    expect(screen.getByRole("status")).toHaveTextContent("Loading feed");
    expect(container.querySelectorAll("[data-row]")).toHaveLength(3);
    rerender(<ScreenSkeleton variant="card" count={2} animated={false} />);
    expect(container.firstElementChild).toHaveAttribute("data-variant", "card");
    expect(container.firstElementChild).not.toHaveClass("animate-pulse");
  });
});


describe("LargeTitleHeader", () => {
  it("collapses by prop, and by the scroll position of a container", () => {
    const { rerender, container } = render(<LargeTitleHeader title="Inbox" collapsed={false} onBack={() => {}} />);
    expect(container.querySelector("header")).toHaveAttribute("data-collapsed", "false");
    expect(screen.getByRole("button", { name: "Back" })).toBeInTheDocument();
    rerender(<LargeTitleHeader title="Inbox" collapsed />);
    expect(container.querySelector("header")).toHaveAttribute("data-collapsed", "true");
  });
  it("follows scrollRef", () => {
    const el = document.createElement("div");
    const ref = { current: el };
    const { container } = render(<LargeTitleHeader title="T" scrollRef={ref} collapseAt={20} />);
    expect(container.querySelector("header")).toHaveAttribute("data-collapsed", "false");
    act(() => { el.scrollTop = 40; el.dispatchEvent(new Event("scroll")); });
    expect(container.querySelector("header")).toHaveAttribute("data-collapsed", "true");
  });
});

describe("PickerSheet", () => {
  it("is a radiogroup that picks, closes and supports arrows", () => {
    const onValueChange = vi.fn();
    const onOpenChange = vi.fn();
    render(<PickerSheet open onOpenChange={onOpenChange} title="Sort by" value="new" onValueChange={onValueChange} options={[{ value: "new", label: "Newest" }, { value: "top", label: "Top" }]} />);
    expect(screen.getByRole("radio", { name: "Newest" })).toHaveAttribute("aria-checked", "true");
    fireEvent.keyDown(screen.getByRole("radiogroup"), { key: "ArrowDown" });
    expect(onValueChange).toHaveBeenCalledWith("top");
    fireEvent.click(screen.getByRole("radio", { name: "Top" }));
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });
});

describe("StickyCtaBar", () => {
  it("shows the value and fires the button", () => {
    const onCtaClick = vi.fn();
    render(<StickyCtaBar label="Total" value="$48.00" ctaLabel="Pay now" onCtaClick={onCtaClick} />);
    expect(screen.getByText("$48.00")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Pay now" }));
    expect(onCtaClick).toHaveBeenCalled();
  });
});

describe("restored tests (recovered from worker patches)", () => {
  const PullToRefresh = PullToRefreshWorker;
  const OfflineBanner = OfflineBannerWorker;
  const FabSpeedDial = FabSpeedDialWorker;
  it("refreshes when pulled past the threshold and announces it", async () => {
    let done!: () => void;
    const onRefresh = vi.fn(() => new Promise<void>((r) => { done = r; }));
    const { container } = render(<PullToRefresh onRefresh={onRefresh} threshold={50}>list</PullToRefresh>);
    const box = container.firstElementChild as HTMLElement;
    ptr(box, "pointerdown", 0, 0);
    ptr(box, "pointermove", 0, 40);
    expect(box).toHaveAttribute("data-phase", "pulling");
    ptr(box, "pointermove", 0, 140);
    expect(box).toHaveAttribute("data-phase", "ready");
    ptr(box, "pointerup", 0, 140);
    expect(onRefresh).toHaveBeenCalledTimes(1);
    expect(box).toHaveAttribute("data-phase", "refreshing");
    expect(screen.getByRole("status")).toHaveTextContent("Refreshing");
    await act(async () => { done(); });
    expect(box).toHaveAttribute("data-phase", "idle");
  });

  it("does nothing on a short pull and offers a keyboard button", async () => {
    const onRefresh = vi.fn(async () => {});
    const { container } = render(<PullToRefresh onRefresh={onRefresh} threshold={80}>x</PullToRefresh>);
    const box = container.firstElementChild as HTMLElement;
    ptr(box, "pointerdown", 0, 0);
    ptr(box, "pointermove", 0, 30);
    ptr(box, "pointerup", 0, 30);
    expect(onRefresh).not.toHaveBeenCalled();
    expect(box).toHaveAttribute("data-phase", "idle");
    await act(async () => { fireEvent.click(screen.getByRole("button", { name: "Refresh" })); });
    expect(onRefresh).toHaveBeenCalledTimes(1);
  });

  it("shows when offline with retry, confirms when back, then hides", () => {
    vi.useFakeTimers();
    const onRetry = vi.fn();
    const { rerender } = render(<OfflineBanner offline={false} onRetry={onRetry} recoveredMs={1000} />);
    expect(screen.queryByRole("status")).toBeNull();
    rerender(<OfflineBanner offline onRetry={onRetry} recoveredMs={1000} />);
    expect(screen.getByRole("status")).toHaveAttribute("data-state", "offline");
    fireEvent.click(screen.getByRole("button", { name: "Retry" }));
    expect(onRetry).toHaveBeenCalled();
    rerender(<OfflineBanner offline={false} onRetry={onRetry} recoveredMs={1000} />);
    expect(screen.getByRole("status")).toHaveTextContent("Back online");
    act(() => { vi.advanceTimersByTime(1100); });
    expect(screen.queryByRole("status")).toBeNull();
    vi.useRealTimers();
  });

  it("follows window offline and online events when uncontrolled", () => {
    render(<OfflineBanner />);
    expect(screen.queryByRole("status")).toBeNull();
    act(() => { window.dispatchEvent(new Event("offline")); });
    expect(screen.getByRole("status")).toHaveAttribute("data-state", "offline");
  });

  it("opens, runs an action and closes, and Escape closes", () => {
    const onSelect = vi.fn();
    render(<FabSpeedDial actions={[{ id: "n", label: "New note", icon: "N", onSelect }]} />);
    const fab = screen.getByRole("button", { name: "Actions" });
    expect(fab).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(fab);
    expect(fab).toHaveAttribute("aria-expanded", "true");
    fireEvent.keyDown(fab, { key: "Escape" });
    expect(fab).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(fab);
    fireEvent.click(screen.getByRole("button", { name: /New note/ }));
    expect(onSelect).toHaveBeenCalled();
    expect(fab).toHaveAttribute("aria-expanded", "false");
  });
});
