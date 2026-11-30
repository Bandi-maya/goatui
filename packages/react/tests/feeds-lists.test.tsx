import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import {
  ActivityFeed, AvatarList, ChangelogList, CommentList, ContactList, FileList, FilterableActivityFeed, InfiniteList,
  LeaderboardList, MilestoneList, NotificationFeed, PinnedList, QueueList, RankedList, ReviewList, SelectionList,
  SwipeActionList, ThreadedActivityFeed, TransactionList, VersionHistoryList, formatBytes,
} from "../src";
import { ActivityFeedWorker } from "../src/components/activity-feed-worker";

const act = [
  { id: "1", actor: "Ada Lovelace", action: "commented on", target: "Engine", time: "2m", group: "Today", unread: true },
  { id: "2", actor: "Alan Turing", action: "merged", target: "PR 12", time: "1h", group: "Today" },
  { id: "3", actor: "Grace Hopper", action: "opened", target: "Issue 4", time: "2d", group: "Earlier" },
];

describe("feeds", () => {
  it("ThreadedActivityFeed toggles a thread and reports it", () => {
    const onThreadToggle = vi.fn();
    render(<ThreadedActivityFeed items={[{ ...act[0], replies: [act[1]] }]} onThreadToggle={onThreadToggle} />);
    fireEvent.click(screen.getByRole("button"));
    expect(onThreadToggle).toHaveBeenCalledWith("1", true);
  });
  it("FilterableActivityFeed filters by chip", async () => {
    const onFilterChange = vi.fn();
    render(<FilterableActivityFeed items={[{ ...act[0], type: "comment" }, { ...act[1], type: "merge" }]} onFilterChange={onFilterChange} />);
    fireEvent.click(screen.getByRole("button", { name: /merge/i }));
    expect(onFilterChange).toHaveBeenCalledWith("merge");
    await waitFor(() => expect(screen.queryByText(/Ada Lovelace/)).toBeNull());
  });
  it("NotificationFeed marks one and all read", () => {
    const onRead = vi.fn();
    const items = [{ id: "n1", actor: "Ada", text: "liked", time: "1m", group: "Today" }, { id: "n2", actor: "Bo", text: "followed", time: "2m", group: "Today" }];
    render(<NotificationFeed items={items} onRead={onRead} />);
    expect(screen.getByText("2 unread")).toBeInTheDocument();
    fireEvent.click(screen.getByText("liked"));
    expect(onRead).toHaveBeenCalledWith("n1");
    expect(screen.getByText("1 unread")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Mark all read" }));
    expect(screen.getByText("0 unread")).toBeInTheDocument();
  });
});

describe("history lists", () => {
  it("ChangelogList opens only the newest entry and toggles others", () => {
    const entries = [
      { version: "2.0.0", date: "Nov 1", changes: [{ kind: "added" as const, text: "Feeds" }] },
      { version: "1.9.0", date: "Oct 1", changes: [{ kind: "fixed" as const, text: "Focus bug" }] },
    ];
    render(<ChangelogList entries={entries} />);
    expect(screen.getByText("Feeds")).toBeInTheDocument();
    expect(screen.queryByText("Focus bug")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: /1\.9\.0/ }));
    expect(screen.getByText("Focus bug")).toBeInTheDocument();
  });
  it("MilestoneList clamps progress and exposes it", () => {
    render(<MilestoneList milestones={[{ id: "m", title: "Beta", progress: 140 }, { id: "n", title: "GA", progress: 30 }]} />);
    expect(screen.getByRole("progressbar", { name: "Beta progress" })).toHaveAttribute("aria-valuenow", "100");
    expect(screen.getByRole("progressbar", { name: "GA progress" })).toHaveAttribute("aria-valuenow", "30");
  });
  it("TransactionList signs amounts and totals each day", () => {
    render(<TransactionList transactions={[{ id: "t1", merchant: "Cafe", amount: -5, date: "Nov 1" }, { id: "t2", merchant: "Pay", amount: 100, date: "Nov 1" }]} />);
    expect(screen.getByText("+$100.00", { selector: "span.shrink-0" })).toBeInTheDocument();
    expect(screen.getAllByText("+$95.00")).toHaveLength(1);
  });
});

describe("ranked and social lists", () => {
  it("ReviewList sorts and counts helpful once", () => {
    const reviews = [{ id: "a", author: "Ada", rating: 2, body: "Meh", date: "d", helpful: 1 }, { id: "b", author: "Bo", rating: 5, body: "Great", date: "d", helpful: 0 }];
    render(<ReviewList reviews={reviews} />);
    fireEvent.change(screen.getByRole("combobox"), { target: { value: "highest" } });
    const items = screen.getAllByRole("listitem");
    expect(within(items[0]).getByText("Bo")).toBeInTheDocument();
    const btn = within(items[1]).getByRole("button", { name: /Helpful/ });
    fireEvent.click(btn);
    expect(btn).toHaveAttribute("aria-pressed", "true");
    expect(btn).toHaveTextContent("2");
  });
  it("LeaderboardList orders by score and keeps the viewer visible", () => {
    const e = [{ id: "a", name: "Ada", score: 10 }, { id: "b", name: "Bo", score: 50 }, { id: "c", name: "Cy", score: 30 }];
    render(<LeaderboardList entries={e} limit={1} youId="a" />);
    const rows = screen.getAllByRole("listitem");
    expect(rows).toHaveLength(2);
    expect(rows[0]).toHaveAttribute("aria-label", "Rank 1, Bo, 50 pts");
    expect(rows[1]).toHaveAttribute("aria-label", "Rank 3, Ada, 10 pts");
  });
  it("RankedList moves rows with the buttons", () => {
    const onValueChange = vi.fn();
    render(<RankedList items={[{ id: "a", label: "Alpha" }, { id: "b", label: "Beta" }]} onValueChange={onValueChange} />);
    expect(screen.getByRole("button", { name: "Move Alpha up" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Move Alpha down" }));
    expect(onValueChange).toHaveBeenCalledWith(["b", "a"]);
  });
  it("AvatarList stacks with an overflow chip and shows rows", () => {
    const p = ["Ada L", "Bo K", "Cy M", "Di N", "Ed O", "Flo P"].map((n, i) => ({ id: String(i), name: n }));
    const { rerender } = render(<AvatarList people={p} max={3} />);
    expect(screen.getByText("+3")).toBeInTheDocument();
    rerender(<AvatarList layout="rows" people={[{ id: "1", name: "Ada L", role: "Eng", status: "online" }]} />);
    expect(screen.getByRole("img", { name: "online" })).toBeInTheDocument();
  });
  it("ContactList groups by letter and selects", () => {
    const onSelectContact = vi.fn();
    render(<ContactList contacts={[{ id: "1", name: "Bo" }, { id: "2", name: "Ada" }]} onSelectContact={onSelectContact} />);
    expect(screen.getByRole("region", { name: "A" })).toBeInTheDocument();
    fireEvent.click(screen.getByText("Bo"));
    expect(onSelectContact).toHaveBeenCalledWith("1");
  });
});

describe("working lists", () => {
  it("FileList formats sizes and removes", () => {
    expect(formatBytes(512)).toBe("512 B");
    expect(formatBytes(1536)).toBe("1.5 KB");
    const onRemove = vi.fn();
    render(<FileList files={[{ id: "f", name: "a.pdf", size: 2048, progress: 40 }]} onRemove={onRemove} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "40");
    fireEvent.click(screen.getByRole("button", { name: "Remove a.pdf" }));
    expect(onRemove).toHaveBeenCalledWith("f");
  });
  it("QueueList summarises and offers retry and cancel", () => {
    const onRetry = vi.fn(); const onCancel = vi.fn();
    const jobs = [{ id: "1", label: "A", status: "active" as const }, { id: "2", label: "B", status: "failed" as const }, { id: "3", label: "C", status: "waiting" as const }];
    render(<QueueList jobs={jobs} onRetry={onRetry} onCancel={onCancel} />);
    expect(screen.getByText(/1 running · 1 waiting · 0 done · 1 failed/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Retry" }));
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(onRetry).toHaveBeenCalledWith("2");
    expect(onCancel).toHaveBeenCalledWith("3");
  });
  it("SwipeActionList reveals the action from the row button", () => {
    const onAction = vi.fn();
    render(<SwipeActionList rows={[{ id: "1", title: "Mail" }]} onAction={onAction} />);
    const row = screen.getByRole("button", { name: "Mail" });
    fireEvent.click(row);
    expect(row).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(screen.getByRole("button", { name: "Archive" }));
    expect(onAction).toHaveBeenCalledWith("1");
  });
  it("PinnedList moves a pinned row into the Pinned section", () => {
    const onPinnedChange = vi.fn();
    render(<PinnedList items={[{ id: "a", title: "Alpha" }, { id: "b", title: "Beta" }]} onPinnedChange={onPinnedChange} />);
    expect(screen.queryByText("Pinned")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Pin Beta" }));
    expect(onPinnedChange).toHaveBeenCalledWith(["b"]);
    expect(screen.getByText("Pinned")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Unpin Beta" })).toHaveAttribute("aria-pressed", "true");
  });
  it("SelectionList shows the bar, selects all and runs actions", () => {
    const run = vi.fn();
    render(<SelectionList items={[{ id: "a", title: "A" }, { id: "b", title: "B" }]} actions={[{ label: "Delete", onRun: run }]} />);
    expect(screen.queryByRole("toolbar")).toBeNull();
    fireEvent.click(screen.getByText("A"));
    expect(screen.getByText("1 selected")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Select all" }));
    fireEvent.click(screen.getByRole("button", { name: "Delete" }));
    expect(run).toHaveBeenCalledWith(["a", "b"]);
  });
});

describe("restored tests (recovered from worker patches)", () => {
  const ActivityFeed = ActivityFeedWorker;
  it("ActivityFeed groups rows under headings and shows empty state", () => {
    const { rerender } = render(<ActivityFeed items={act} />);
    expect(screen.getByText("Earlier")).toBeInTheDocument();
    expect(screen.getAllByText("Today")).toHaveLength(1);
    rerender(<ActivityFeed items={[]} empty="Quiet" />);
    expect(screen.getByText("Quiet")).toBeInTheDocument();
  });
});
