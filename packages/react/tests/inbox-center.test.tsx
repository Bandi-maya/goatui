import * as React from "react";
import { EmptyInboxStateWorker } from "../src/components/empty-inbox-state-worker";
import { describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { NotificationListItem } from "../src/components/notification-list-item";
import { NotificationDayGroup } from "../src/components/notification-day-group";
import { ChannelPreferenceRow } from "../src/components/channel-preference-row";
import { QuietHoursRow } from "../src/components/quiet-hours-row";
import { InboxMessageRow } from "../src/components/inbox-message-row";
import { ThreadPaneHeader } from "../src/components/thread-pane-header";
import { EmptyInboxState } from "../src/components/empty-inbox-state";
import { SnoozePickerBody } from "../src/components/snooze-picker-body";
import { DigestSummaryCard } from "../src/components/digest-summary-card";
import { MentionChip } from "../src/components/mention-chip";
import { NotificationBell } from "../src/components/notification-bell";
import { InboxFilterTabs } from "../src/components/inbox-filter-tabs";
import { DigestSummaryCardWorker } from "../src/components/digest-summary-card-worker";

describe("NotificationListItem", () => {
  it("speaks unread state and runs actions", () => {
    const a = vi.fn(); const open = vi.fn(); const tog = vi.fn();
    const { container, rerender } = render(<NotificationListItem title="New comment" description="Asha replied" time="5m" unread className="x" onOpen={open} onToggleRead={tog} actions={[{ id: "r", label: "Reply", primary: true, onSelect: a }]} />);
    expect(container.firstElementChild).toHaveClass("x");
    expect(container.firstElementChild).toHaveAttribute("data-unread");
    expect(screen.getByText("Unread")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Reply" }));
    expect(a).toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: /New comment/ }));
    expect(open).toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Mark as read" }));
    expect(tog).toHaveBeenCalled();
    rerender(<NotificationListItem title="New comment" onToggleRead={tog} />);
    expect(screen.queryByText("Unread")).toBeNull();
    expect(screen.getByRole("button", { name: "Mark as unread" })).toBeInTheDocument();
  });
  it("renders plain without handlers", () => {
    render(<NotificationListItem title="Plain" />);
    expect(screen.queryByRole("button")).toBeNull();
  });
});

describe("NotificationDayGroup", () => {
  it("labels the section and offers Mark all read only with unread items", () => {
    const on = vi.fn();
    const { rerender } = render(<NotificationDayGroup label="Today" unreadCount={3} onMarkAllRead={on}><p>child</p></NotificationDayGroup>);
    expect(screen.getByRole("region", { name: /Today/ })).toBeInTheDocument();
    expect(screen.getByText("3 unread")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Mark all read" }));
    expect(on).toHaveBeenCalled();
    rerender(<NotificationDayGroup label="Today" unreadCount={0} onMarkAllRead={on}><p>child</p></NotificationDayGroup>);
    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.getByText("child")).toBeInTheDocument();
  });
});

describe("ChannelPreferenceRow", () => {
  const channels = [{ id: "email", label: "Email" }, { id: "push", label: "Push" }, { id: "sms", label: "SMS", disabled: true }];
  it("toggles channels and reports the next map", () => {
    const on = vi.fn();
    render(<ChannelPreferenceRow label="Mentions" channels={channels} defaultValue={{ email: true }} onChannelChange={on} className="x" />);
    expect(screen.getByRole("group", { name: "Mentions" })).toHaveClass("x");
    expect(screen.getByRole("switch", { name: "Mentions by Email" })).toHaveAttribute("aria-checked", "true");
    fireEvent.click(screen.getByRole("switch", { name: "Mentions by Push" }));
    expect(on).toHaveBeenLastCalledWith("push", true, { email: true, push: true });
    expect(screen.getByRole("switch", { name: "Mentions by Push" })).toHaveAttribute("aria-checked", "true");
    expect(screen.getByRole("switch", { name: "Mentions by SMS" })).toBeDisabled();
  });
  it("supports controlled value", () => {
    const { rerender } = render(<ChannelPreferenceRow label="L" channels={channels} value={{ email: false }} />);
    fireEvent.click(screen.getByRole("switch", { name: "L by Email" }));
    expect(screen.getByRole("switch", { name: "L by Email" })).toHaveAttribute("aria-checked", "false");
    rerender(<ChannelPreferenceRow label="L" channels={channels} value={{ email: true }} />);
    expect(screen.getByRole("switch", { name: "L by Email" })).toHaveAttribute("aria-checked", "true");
  });
});

describe("QuietHoursRow", () => {
  it("disables times until switched on and reports changes", () => {
    const on = vi.fn();
    render(<QuietHoursRow onValueChange={on} />);
    const from = screen.getByLabelText("Quiet hours from") as HTMLInputElement;
    expect(from).toBeDisabled();
    fireEvent.click(screen.getByRole("switch", { name: "Quiet hours on" }));
    expect(on).toHaveBeenLastCalledWith({ enabled: true, from: "22:00", to: "07:00" });
    expect(from).not.toBeDisabled();
    fireEvent.change(screen.getByLabelText("Quiet hours to"), { target: { value: "06:30" } });
    expect(on).toHaveBeenLastCalledWith({ enabled: true, from: "22:00", to: "06:30" });
  });
});

describe("InboxMessageRow", () => {
  const ptr = (el: Element, type: string, clientX: number) => act(() => { el.dispatchEvent(Object.assign(new Event(type, { bubbles: true }), { clientX, pointerId: 1 })); });
  const setup = (p = {}) => {
    const del = vi.fn(); const arch = vi.fn(); const open = vi.fn();
    const r = render(<InboxMessageRow sender="Asha" subject="Lunch?" preview="Are you free" time="9:41" unread onOpen={open} endActions={[{ id: "del", label: "Delete", tone: "destructive", onSelect: del }]} startActions={[{ id: "arch", label: "Archive", tone: "success", onSelect: arch }]} {...p} />);
    return { ...r, del, arch, open, layer: r.container.querySelector("[style*=translate]") as HTMLElement };
  };
  it("shows content and opens on click", () => {
    const { open } = setup();
    expect(screen.getByText("Unread")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Asha/ }));
    expect(open).toHaveBeenCalled();
  });
  it("keeps actions hidden until revealed, then reveals by drag and runs them", () => {
    const { layer, container, del } = setup();
    expect(screen.queryByRole("button", { name: "Delete" })).toBeNull();
    ptr(layer, "pointerdown", 200);
    ptr(layer, "pointermove", 120);
    expect(layer.style.transform).toBe("translateX(-76px)");
    ptr(layer, "pointerup", 120);
    expect(container.firstElementChild).toHaveAttribute("data-open", "end");
    fireEvent.click(screen.getByRole("button", { name: "Delete" }));
    expect(del).toHaveBeenCalled();
    expect(container.firstElementChild).not.toHaveAttribute("data-open");
  });
  it("snaps back on a short drag and clamps long ones", () => {
    const { layer, container } = setup();
    ptr(layer, "pointerdown", 200);
    ptr(layer, "pointermove", 180);
    ptr(layer, "pointerup", 180);
    expect(container.firstElementChild).not.toHaveAttribute("data-open");
    ptr(layer, "pointerdown", 100);
    ptr(layer, "pointermove", 400);
    expect(layer.style.transform).toBe("translateX(76px)");
    ptr(layer, "pointerup", 400);
    expect(container.firstElementChild).toHaveAttribute("data-open", "start");
  });
  it("works from the keyboard and closes on Escape", () => {
    const { container } = setup();
    const row = screen.getByRole("button", { name: /Asha/ });
    fireEvent.keyDown(row, { key: "ArrowLeft" });
    expect(container.firstElementChild).toHaveAttribute("data-open", "end");
    fireEvent.keyDown(row, { key: "Escape" });
    expect(container.firstElementChild).not.toHaveAttribute("data-open");
    fireEvent.keyDown(row, { key: "ArrowRight" });
    expect(container.firstElementChild).toHaveAttribute("data-open", "start");
    fireEvent.keyDown(row, { key: "ArrowLeft" });
    expect(container.firstElementChild).not.toHaveAttribute("data-open");
  });
  it("does nothing sideways without actions", () => {
    const { container } = render(<InboxMessageRow sender="S" subject="Sub" />);
    fireEvent.keyDown(screen.getByRole("button"), { key: "ArrowLeft" });
    expect(container.firstElementChild).not.toHaveAttribute("data-open");
  });
});

describe("ThreadPaneHeader", () => {
  it("shows subject, summary, labels, actions and back", () => {
    const back = vi.fn(); const act1 = vi.fn();
    render(<ThreadPaneHeader subject="Q4 plan" participants="Asha and Sam" messageCount={1} labels={[{ id: "a", label: "Work" }]} actions={[{ id: "ar", label: "Archive", onSelect: act1 }]} onBack={back} className="x" />);
    expect(screen.getByRole("heading", { name: "Q4 plan" })).toBeInTheDocument();
    expect(screen.getByText("Asha and Sam · 1 message")).toBeInTheDocument();
    expect(screen.getByText("Work")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Archive" }));
    fireEvent.click(screen.getByRole("button", { name: "Back to inbox" }));
    expect(act1).toHaveBeenCalled(); expect(back).toHaveBeenCalled();
  });
  it("pluralises the count and hides back without a handler", () => {
    render(<ThreadPaneHeader subject="S" messageCount={4} />);
    expect(screen.getByText("4 messages")).toBeInTheDocument();
    expect(screen.queryByRole("button")).toBeNull();
  });
});


describe("SnoozePickerBody", () => {
  const presets = [{ id: "later", label: "Later today", hint: "6:00 PM" }, { id: "tom", label: "Tomorrow" }];
  it("picks a preset", () => {
    const on = vi.fn();
    render(<SnoozePickerBody presets={presets} onSnooze={on} />);
    fireEvent.click(screen.getByRole("button", { name: /Tomorrow/ }));
    expect(on).toHaveBeenCalledWith({ type: "preset", id: "tom" });
    expect(screen.getByText("6:00 PM")).toBeInTheDocument();
  });
  it("needs a date for a custom time", () => {
    const on = vi.fn();
    render(<SnoozePickerBody presets={presets} onSnooze={on} />);
    const save = screen.getByRole("button", { name: "Save" });
    expect(save).toBeDisabled();
    fireEvent.change(screen.getByLabelText("Snooze date"), { target: { value: "2026-12-01" } });
    fireEvent.change(screen.getByLabelText("Snooze time"), { target: { value: "14:30" } });
    expect(save).not.toBeDisabled();
    fireEvent.click(save);
    expect(on).toHaveBeenCalledWith({ type: "custom", date: "2026-12-01", time: "14:30" });
  });
  it("can hide the custom form", () => {
    render(<SnoozePickerBody presets={presets} onSnooze={() => {}} noCustom />);
    expect(screen.queryByLabelText("Snooze date")).toBeNull();
  });
});


describe("MentionChip", () => {
  it("is plain text without a handler and marks the current user", () => {
    const { container, rerender } = render(<MentionChip name="asha" className="x" />);
    expect(container.firstElementChild!.tagName).toBe("SPAN");
    expect(container.firstElementChild).toHaveClass("x");
    expect(screen.getByText("@asha")).toBeInTheDocument();
    rerender(<MentionChip name="bandi" self />);
    expect(screen.getByText("(you)")).toBeInTheDocument();
    expect(container.firstElementChild).toHaveAttribute("data-self");
  });
  it("becomes a button with a click handler", () => {
    const on = vi.fn();
    render(<MentionChip name="sam" onClick={on} />);
    fireEvent.click(screen.getByRole("button", { name: "@sam" }));
    expect(on).toHaveBeenCalled();
  });
});

describe("NotificationBell", () => {
  it("names the count and hides the badge at zero", () => {
    const { container, rerender } = render(<NotificationBell />);
    expect(screen.getByRole("button", { name: "Notifications" })).toBeInTheDocument();
    expect(container.querySelector("[data-badge]")).toBeNull();
    rerender(<NotificationBell count={3} />);
    expect(screen.getByRole("button", { name: "Notifications, 3 unread" })).toBeInTheDocument();
    expect(container.querySelector("[data-badge]")!.textContent).toBe("3");
    expect(container.querySelector("[data-pulse]")).toBeNull();
  });
  it("caps large counts, pulses and keeps its click handler", () => {
    const click = vi.fn();
    const { container } = render(<NotificationBell count={250} pulse onClick={click} className="x" />);
    expect(container.querySelector("[data-badge]")!.textContent).toBe("99+");
    expect(container.querySelector("[data-pulse]")).not.toBeNull();
    expect(container.querySelector("[data-pulse]")!.className).toContain("motion-reduce:hidden");
    fireEvent.click(screen.getByRole("button"));
    expect(click).toHaveBeenCalled();
    expect(screen.getByRole("button")).toHaveClass("x");
  });
});

describe("InboxFilterTabs", () => {
  const tabs = [{ id: "all", label: "All", count: 24 }, { id: "unread", label: "Unread", count: 3 }, { id: "mentions", label: "Mentions" }];
  it("is a tablist with counts, click and arrow keys", () => {
    const on = vi.fn();
    render(<InboxFilterTabs tabs={tabs} onValueChange={on} />);
    expect(screen.getByRole("tablist")).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: /All/ })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("24")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("tab", { name: /Unread/ }));
    expect(on).toHaveBeenLastCalledWith("unread");
    fireEvent.keyDown(screen.getByRole("tab", { name: /Unread/ }), { key: "ArrowRight" });
    expect(on).toHaveBeenLastCalledWith("mentions");
    fireEvent.keyDown(screen.getByRole("tab", { name: /Mentions/ }), { key: "ArrowRight" });
    expect(on).toHaveBeenLastCalledWith("all");
    fireEvent.keyDown(screen.getByRole("tab", { name: /All/ }), { key: "End" });
    expect(on).toHaveBeenLastCalledWith("mentions");
    fireEvent.keyDown(screen.getByRole("tab", { name: /Mentions/ }), { key: "Home" });
    expect(on).toHaveBeenLastCalledWith("all");
  });
  it("supports a controlled value", () => {
    render(<InboxFilterTabs tabs={tabs} value="mentions" />);
    expect(screen.getByRole("tab", { name: /Mentions/ })).toHaveAttribute("aria-selected", "true");
  });
});

describe("restored tests (recovered from worker patches)", () => {
  const EmptyInboxState = EmptyInboxStateWorker;
  const DigestSummaryCard = DigestSummaryCardWorker;
  it("shows defaults, tip and action", () => {
    const { rerender } = render(<EmptyInboxState className="x" />);
    expect(screen.getByRole("status")).toHaveClass("x");
    expect(screen.getByText("You're all caught up")).toBeInTheDocument();
    expect(screen.queryByText(/Tip:/)).toBeNull();
    rerender(<EmptyInboxState title="Zero" tip="Press E to archive" action={<button>Compose</button>} />);
    expect(screen.getByText("Zero")).toBeInTheDocument();
    expect(screen.getByText(/Press E to archive/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Compose" })).toBeInTheDocument();
  });

  it("renders stats with arrows and text, highlights and open", () => {
    const open = vi.fn();
    render(<DigestSummaryCard title="Weekly digest" period="Week of Nov 23" stats={[{ label: "Messages", value: "128", delta: "+12%", direction: "up" }, { label: "Replies", value: "40" }]} highlights={[{ id: "1", text: "Asha mentioned you" }]} onOpen={open} className="x" />);
    expect(screen.getByRole("heading", { name: "Weekly digest" })).toBeInTheDocument();
    expect(screen.getByText("Week of Nov 23")).toBeInTheDocument();
    expect(screen.getByText("128")).toBeInTheDocument();
    expect(screen.getByText(/\+12%/)).toBeInTheDocument();
    expect(screen.getByText("Asha mentioned you")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Open full digest" }));
    expect(open).toHaveBeenCalled();
  });
});
