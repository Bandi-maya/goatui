import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { NotificationPopover } from "../src/components/notification-popover";
import { TooltipToolbar } from "../src/components/tooltip-toolbar";
import { EventPopover } from "../src/components/event-popover";
import { ChecklistPopover } from "../src/components/checklist-popover";

describe("NotificationPopover", () => {
  const items = [{ id: "a", title: "Reply", time: "2m" }, { id: "b", title: "Merged", time: "1h" }];
  it("shows the unread count, marks one read, then all", async () => {
    const onRead = vi.fn();
    const onMarkAllRead = vi.fn();
    render(<NotificationPopover items={items} onRead={onRead} onMarkAllRead={onMarkAllRead} />);
    const bell = screen.getByRole("button", { name: "Notifications, 2 unread" });
    await userEvent.click(bell);
    await userEvent.click(screen.getByRole("button", { name: /Reply/ }));
    expect(onRead).toHaveBeenCalledWith("a");
    await userEvent.click(screen.getByRole("button", { name: "Mark all read" }));
    expect(onMarkAllRead).toHaveBeenCalledWith(["b"]);
    expect(screen.getByText("You are all caught up.")).toBeInTheDocument();
  });
});

describe("TooltipToolbar", () => {
  it("fires onSelect for each tool and exposes labels", async () => {
    const onSelect = vi.fn();
    render(<TooltipToolbar onSelect={onSelect} tools={[{ id: "edit", label: "Edit page", kbd: "E", icon: <span>e</span> }, { id: "share", label: "Share", icon: <span>s</span> }]} />);
    await userEvent.click(screen.getByRole("button", { name: "Share" }));
    expect(onSelect).toHaveBeenCalledWith("share");
    expect(screen.getByRole("toolbar")).toBeInTheDocument();
  });
  it("opens a tooltip with the shortcut on focus", async () => {
    render(<TooltipToolbar delayDuration={0} tools={[{ id: "edit", label: "Edit page", kbd: "E", icon: <span>e</span> }]} />);
    await userEvent.tab();
    expect((await screen.findAllByText("E")).length).toBeGreaterThan(0);
  });
});

describe("EventPopover", () => {
  it("saves an RSVP", async () => {
    const onValueChange = vi.fn();
    render(<EventPopover title="Design sync" time="Today" attendees={["AR"]} extraCount={4} onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole("button", { name: /Design sync/ }));
    expect(screen.getByText("5 attending")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Maybe" }));
    expect(onValueChange).toHaveBeenCalledWith("Maybe");
    expect(screen.getByRole("button", { name: "Maybe" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("status")).toHaveTextContent("RSVP saved: Maybe");
  });
});

describe("ChecklistPopover", () => {
  it("ticks items and updates the count", async () => {
    const onDoneChange = vi.fn();
    render(<ChecklistPopover items={[{ id: "a", label: "Invite team" }, { id: "b", label: "Connect repo" }]} defaultDone={["a"]} onDoneChange={onDoneChange} />);
    const trigger = screen.getByRole("button", { name: /Setup, 1\/2/ });
    await userEvent.click(trigger);
    await userEvent.click(screen.getByRole("checkbox", { name: "Connect repo" }));
    expect(onDoneChange).toHaveBeenCalledWith(["a", "b"]);
    expect(screen.getByRole("button", { name: /Setup, 2\/2/ })).toBeInTheDocument();
    expect(screen.getByText("All done.")).toBeInTheDocument();
  });
});
