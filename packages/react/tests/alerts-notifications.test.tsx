import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { StatusCallout, AlertBanner, CountdownUndoSnackbar, AnnouncementBar, NotificationDigestList, ConnectionBanner, AlertSummaryStrip } from "../src";

describe("StatusCallout", () => {
  it("uses alert role for danger, status otherwise, and fires action", () => {
    const onClick = vi.fn();
    const { rerender } = render(<StatusCallout tone="danger" title="Failed" action={{ label: "Retry", onClick }} />);
    expect(screen.getByRole("alert")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Retry" }));
    expect(onClick).toHaveBeenCalled();
    rerender(<StatusCallout title="Heads up" description="Body" />);
    expect(screen.getByRole("status")).toHaveTextContent("Body");
  });
});

describe("AlertBanner", () => {
  it("renders only when open and dismisses", () => {
    const onDismiss = vi.fn();
    const { rerender } = render(<AlertBanner open={false} message="Hi" onDismiss={onDismiss} />);
    expect(screen.queryByText("Hi")).toBeNull();
    rerender(<AlertBanner open message="Hi" onDismiss={onDismiss} />);
    fireEvent.click(screen.getByRole("button", { name: "Dismiss" }));
    expect(onDismiss).toHaveBeenCalled();
  });
});

describe("CountdownUndoSnackbar", () => {
  it("calls onTimeout after the duration and onUndo on click, pausing on hover", () => {
    vi.useFakeTimers();
    const onTimeout = vi.fn();
    const onUndo = vi.fn();
    render(<CountdownUndoSnackbar open message="Deleted" duration={1000} onUndo={onUndo} onTimeout={onTimeout} />);
    act(() => { vi.advanceTimersByTime(500); });
    fireEvent.mouseEnter(screen.getByRole("status"));
    act(() => { vi.advanceTimersByTime(5000); });
    expect(onTimeout).not.toHaveBeenCalled();
    fireEvent.mouseLeave(screen.getByRole("status"));
    act(() => { vi.advanceTimersByTime(600); });
    expect(onTimeout).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("button", { name: "Undo" }));
    expect(onUndo).toHaveBeenCalled();
    vi.useRealTimers();
  });
});

describe("AnnouncementBar", () => {
  it("shows tag, link and dismiss", () => {
    const onDismiss = vi.fn();
    render(<AnnouncementBar tag="New" message="Launch" link={{ label: "Read", href: "/x" }} onDismiss={onDismiss} />);
    expect(screen.getByRole("link", { name: /Read/ })).toHaveAttribute("href", "/x");
    expect(screen.getByText("New")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Dismiss announcement" }));
    expect(onDismiss).toHaveBeenCalled();
  });
});

describe("NotificationDigestList", () => {
  const groups = [{ heading: "Today", items: [{ id: "1", title: "A", time: "1m", unread: true }, { id: "2", title: "B", time: "2m" }] }];
  it("shows unread count, marks read, clicks items and shows empty text", () => {
    const onMarkAllRead = vi.fn();
    const onItemClick = vi.fn();
    const { rerender } = render(<NotificationDigestList groups={groups} onMarkAllRead={onMarkAllRead} onItemClick={onItemClick} />);
    expect(screen.getByText("(unread)")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Mark all read" }));
    expect(onMarkAllRead).toHaveBeenCalled();
    fireEvent.click(screen.getByText("B"));
    expect(onItemClick).toHaveBeenCalledWith(groups[0].items[1]);
    rerender(<NotificationDigestList groups={[]} />);
    expect(screen.getByText("You're all caught up")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Mark all read" })).toBeDisabled();
  });
});

describe("ConnectionBanner", () => {
  it("hides online, shows offline with retry, shows reconnecting", async () => {
    const onRetry = vi.fn();
    const { rerender } = render(<ConnectionBanner state="online" />);
    expect(screen.queryByRole("status")).toBeNull();
    rerender(<ConnectionBanner state="offline" onRetry={onRetry} />);
    fireEvent.click(await screen.findByRole("button", { name: "Retry" }));
    expect(onRetry).toHaveBeenCalled();
    rerender(<ConnectionBanner state="reconnecting" />);
    expect(await screen.findByText("Reconnecting...")).toBeInTheDocument();
  });
});

describe("AlertSummaryStrip", () => {
  it("selects and clears a tone", () => {
    const onSelect = vi.fn();
    const { rerender } = render(<AlertSummaryStrip counts={{ danger: 2 }} onSelect={onSelect} />);
    fireEvent.click(screen.getByRole("button", { name: /Critical/ }));
    expect(onSelect).toHaveBeenLastCalledWith("danger");
    rerender(<AlertSummaryStrip counts={{ danger: 2 }} selected="danger" onSelect={onSelect} />);
    expect(screen.getByRole("button", { name: /Critical/ })).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(screen.getByRole("button", { name: /Critical/ }));
    expect(onSelect).toHaveBeenLastCalledWith(null);
  });
});
