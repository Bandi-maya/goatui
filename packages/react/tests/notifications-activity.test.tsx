import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import {
  NotificationCenterList,
  NotificationPreferenceMatrix,
  ActivityGroupList,
  UnreadBadgeStack,
  DigestSummaryCard,
  MentionRow,
  InlineBannerActions,
  SnoozeMenu,
  PushPermissionPromptPreview,
  ReadAllBar,
  NotificationFilterChips,
  EmptyNotificationState,
} from "../src";


describe("NotificationPreferenceMatrix", () => {
  it("toggles cells and whole columns", () => {
    const onChange = vi.fn();
    render(<NotificationPreferenceMatrix onChange={onChange} />);
    const cell = screen.getByRole("switch", { name: "Mentions via digest" });
    expect(cell).toHaveAttribute("aria-checked", "false");
    fireEvent.click(cell);
    expect(onChange).toHaveBeenCalledWith("mentions", "digest", true);
    fireEvent.click(screen.getByRole("button", { name: "Push" }));
    expect(onChange).toHaveBeenCalledWith("comments", "push", true);
    const mentionsPush = screen.getByRole("switch", { name: "Mentions via push" });
    expect(mentionsPush).toHaveAttribute("aria-checked", "true");
  });
});

describe("ActivityGroupList", () => {
  it("renders groups and fires callbacks", () => {
    const onOpenEvent = vi.fn();
    const onOpenActor = vi.fn();
    render(<ActivityGroupList onOpenEvent={onOpenEvent} onOpenActor={onOpenActor} />);
    expect(screen.getByText("This week")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /commented on/ }));
    expect(onOpenEvent).toHaveBeenCalledWith("a1");
    fireEvent.click(screen.getByRole("button", { name: "Open Meera Shah" }));
    expect(onOpenActor).toHaveBeenCalledWith("Meera Shah");
  });
});

describe("UnreadBadgeStack", () => {
  it("caps counts and opens a source", () => {
    const onOpen = vi.fn();
    render(<UnreadBadgeStack onOpen={onOpen} />);
    expect(screen.getByText("99+")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Mentions: 3 unread" }));
    expect(onOpen).toHaveBeenCalledWith("mentions");
  });
});

describe("DigestSummaryCard", () => {
  it("shows metrics, highlights and view-all", () => {
    const onViewAll = vi.fn();
    const onOpenHighlight = vi.fn();
    render(<DigestSummaryCard onViewAll={onViewAll} onOpenHighlight={onOpenHighlight} />);
    expect(screen.getByText("Your week in review")).toBeInTheDocument();
    expect(screen.getByText("27%")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Meera needs your review/ }));
    expect(onOpenHighlight).toHaveBeenCalledWith("h1");
    fireEvent.click(screen.getByRole("button", { name: "View all activity" }));
    expect(onViewAll).toHaveBeenCalledTimes(1);
  });
});

describe("MentionRow", () => {
  it("marks read and replies", () => {
    const onMarkRead = vi.fn();
    const onReply = vi.fn();
    render(<MentionRow onMarkRead={onMarkRead} onReply={onReply} />);
    expect(screen.getByText(/tone still feels off/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Mark read" }));
    expect(onMarkRead).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("button", { name: "Mark read" })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Reply" }));
    expect(onReply).toHaveBeenCalledTimes(1);
  });
});

describe("InlineBannerActions", () => {
  it("fires actions and dismisses", () => {
    const onPrimary = vi.fn();
    const onDismiss = vi.fn();
    render(<InlineBannerActions tone="warning" onPrimary={onPrimary} onDismiss={onDismiss} />);
    expect(screen.getByRole("alert")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "View status page" }));
    expect(onPrimary).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("button", { name: "Dismiss banner" }));
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });
});

describe("SnoozeMenu", () => {
  it("snoozes and resumes", () => {
    const onSnooze = vi.fn();
    const onResume = vi.fn();
    render(<SnoozeMenu onSnooze={onSnooze} onResume={onResume} />);
    fireEvent.click(screen.getByRole("button", { name: /Until tomorrow/ }));
    expect(onSnooze).toHaveBeenCalledWith("tomorrow");
    expect(screen.getByText("Notifications snoozed")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Resume notifications" }));
    expect(onResume).toHaveBeenCalledTimes(1);
    expect(screen.getByText("Snooze notifications")).toBeInTheDocument();
  });
});

describe("PushPermissionPromptPreview", () => {
  it("walks pre-prompt to native and reports choices", () => {
    const onEnable = vi.fn();
    const onNativeChoice = vi.fn();
    render(<PushPermissionPromptPreview onEnable={onEnable} onNativeChoice={onNativeChoice} />);
    expect(screen.getByRole("tab", { name: "App pre-prompt" })).toHaveAttribute("aria-selected", "true");
    fireEvent.click(screen.getByRole("button", { name: "Enable push" }));
    expect(onEnable).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("button", { name: "Allow" }));
    expect(onNativeChoice).toHaveBeenCalledWith("allow");
  });
});



describe("EmptyNotificationState", () => {
  it("shows quiet hours and opens settings", () => {
    const onOpenSettings = vi.fn();
    render(<EmptyNotificationState onOpenSettings={onOpenSettings} />);
    expect(screen.getByText("All caught up")).toBeInTheDocument();
    expect(screen.getByText(/Quiet hours/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Notification settings/ }));
    expect(onOpenSettings).toHaveBeenCalledTimes(1);
  });
});

describe("restored tests (recovered from worker patches)", () => {
  it("opens, marks read and archives", () => {
    const onOpen = vi.fn();
    const onArchive = vi.fn();
    render(<NotificationCenterList onOpen={onOpen} onArchive={onArchive} />);
    expect(screen.getByText("Today")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /^Meera mentioned you/ }));
    expect(onOpen).toHaveBeenCalledWith("n1");
    expect(screen.queryAllByLabelText("Unread").length).toBe(1);
    fireEvent.click(screen.getByRole("button", { name: 'Archive "Export ready"' }));
    expect(onArchive).toHaveBeenCalledWith("n3");
    expect(screen.queryByText("Export ready")).not.toBeInTheDocument();
  });

  it("marks all read through busy to done", async () => {
    const onMarkAllRead = vi.fn().mockResolvedValue(undefined);
    render(<ReadAllBar unreadCount={7} onMarkAllRead={onMarkAllRead} />);
    expect(screen.getByText("7 unread")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Mark all read/ }));
    expect(onMarkAllRead).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(screen.getByText("All read")).toBeInTheDocument());
  });

  it("selects a filter", () => {
    const onSelect = vi.fn();
    render(<NotificationFilterChips onSelect={onSelect} />);
    expect(screen.getByRole("tab", { name: /All/ })).toHaveAttribute("aria-selected", "true");
    fireEvent.click(screen.getByRole("tab", { name: /Mentions/ }));
    expect(onSelect).toHaveBeenCalledWith("mentions");
    expect(screen.getByRole("tab", { name: /Mentions/ })).toHaveAttribute("aria-selected", "true");
  });
});
