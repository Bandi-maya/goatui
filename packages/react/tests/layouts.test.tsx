import * as React from "react";
import { EmptyStateWorker } from "../src/components/empty-state-worker";
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import {
  AppShell, AppShellRail, SplitPaneLayout, ListDetailLayout, DetailPageLayout,
  DashboardGridPage, KanbanPage, InboxLayout, InboxCompact,
  EmptyState, EmptyInboxCard, SearchEmptyState, OfflineEmptyState, LockedEmptyState, CreateFirstDropzone,
  NotFoundPage, ErrorPage, MaintenancePage, ComingSoonPage,
} from "../src";
import { ErrorPageWorker } from "../src/components/error-page-worker";
import { AppShellWorker } from "../src/components/app-shell-worker";


describe("AppShellRail", () => {
  it("renders rail items with accessible names", () => {
    render(<AppShellRail items={[{ label: "Home", icon: <span /> }, { label: "Settings", icon: <span /> }]}>body</AppShellRail>);
    expect(screen.getByRole("button", { name: "Home" })).toBeInTheDocument();
    expect(screen.getByText("body")).toBeInTheDocument();
  });
});

describe("SplitPaneLayout", () => {
  it("renders both panes", () => {
    render(<SplitPaneLayout primary={<div>left</div>} secondary={<div>right</div>} ratio={30} />);
    expect(screen.getByText("left")).toBeInTheDocument();
    expect(screen.getByText("right")).toBeInTheDocument();
  });
});

describe("ListDetailLayout", () => {
  const items = [
    { id: "a", title: "Alpha", subtitle: "first" },
    { id: "b", title: "Beta", subtitle: "second" },
  ];
  it("selects an item and renders detail", () => {
    const onSelect = vi.fn();
    render(<ListDetailLayout items={items} onSelect={onSelect} renderDetail={(i) => <div>detail:{i?.title}</div>} />);
    fireEvent.click(screen.getByRole("option", { name: /Beta/ }));
    expect(onSelect).toHaveBeenCalledWith("b");
    expect(screen.getByText("detail:Beta")).toBeInTheDocument();
    expect(screen.getByRole("option", { name: /Beta/ })).toHaveAttribute("aria-selected", "true");
  });
  it("shows empty detail prompt with no selection", () => {
    render(<ListDetailLayout items={items} />);
    expect(screen.getByText("Select an item")).toBeInTheDocument();
  });
});

describe("DetailPageLayout", () => {
  it("renders breadcrumbs, title, meta and children", () => {
    render(
      <DetailPageLayout
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Order 42" }]}
        title="Order 42"
        description="Placed yesterday"
        actions={<button>Edit</button>}
        meta={[{ label: "Status", value: "Paid" }, { label: "Total", value: "$99" }]}
      >
        body
      </DetailPageLayout>
    );
    expect(screen.getByRole("navigation", { name: "Breadcrumb" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Order 42" })).toBeInTheDocument();
    expect(screen.getByText("Paid")).toBeInTheDocument();
    expect(screen.getByText("body")).toBeInTheDocument();
  });
});

describe("DashboardGridPage", () => {
  it("renders metric cards and activity feed", () => {
    render(
      <DashboardGridPage
        metrics={[{ label: "Revenue", value: "$12k", trend: "+8%", trendType: "positive", data: [{ value: 1 }, { value: 3 }, { value: 2 }] }]}
        activity={[{ id: "1", title: "New signup", meta: "2m" }]}
      />
    );
    expect(screen.getByText("Revenue")).toBeInTheDocument();
    expect(screen.getByText("$12k")).toBeInTheDocument();
    expect(screen.getByText("+8%")).toBeInTheDocument();
    expect(screen.getByText("New signup")).toBeInTheDocument();
  });
});

describe("KanbanPage", () => {
  const columns = [
    { id: "todo", title: "To do", cards: [{ id: 1, title: "Task one" }] },
    { id: "done", title: "Done", cards: [] },
  ];
  it("moves a card between columns", () => {
    const onMove = vi.fn();
    render(<KanbanPage columns={columns} onMove={onMove} />);
    // controlled: onMove fires, internal state untouched
    fireEvent.click(screen.getByRole("button", { name: "Move Task one right" }));
    expect(onMove).toHaveBeenCalledWith(1, "todo", "done");
  });
  it("moves a card internally when uncontrolled", () => {
    render(<KanbanPage />);
    const before = screen.getByRole("button", { name: /Move Spacing audit at 360 left/ });
    fireEvent.click(before);
    expect(screen.getByRole("button", { name: /Move Spacing audit at 360 right/ })).toBeInTheDocument();
  });
});

describe("InboxLayout", () => {
  const threads = [
    { id: "t1", subject: "Refund request", preview: "I want...", unread: true, messages: [{ id: "m1", author: "Sam", text: "Hello" }] },
    { id: "t2", subject: "Login issue", messages: [{ id: "m2", author: "Kim", text: "Hi" }] },
  ];
  it("selects a thread and shows its conversation", () => {
    render(<InboxLayout queues={[{ id: "q1", label: "Open", count: 2 }]} threads={threads} />);
    fireEvent.click(screen.getByRole("option", { name: /Refund request/ }));
    expect(screen.getByText("Hello")).toBeInTheDocument();
  });
});

describe("InboxCompact", () => {
  const threads = [{ id: "t1", subject: "Hello there", messages: [{ id: "m1", author: "Sam", text: "Body text" }] }];
  it("swaps list for conversation and back", () => {
    render(<InboxCompact threads={threads} />);
    fireEvent.click(screen.getByRole("option", { name: /Hello there/ }));
    expect(screen.getByText("Body text")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Back to inbox" }));
    expect(screen.getByRole("option", { name: /Hello there/ })).toBeInTheDocument();
  });
});

describe("Empty states", () => {
  it("variants render their defaults", () => {
    render(<>
      <EmptyInboxCard />
      <SearchEmptyState />
      <OfflineEmptyState />
      <LockedEmptyState />
    </>);
    expect(screen.getByText("You're all caught up")).toBeInTheDocument();
    expect(screen.getByText("No results found")).toBeInTheDocument();
    expect(screen.getByText("You're offline")).toBeInTheDocument();
    expect(screen.getByText("This content is locked")).toBeInTheDocument();
  });
  it("CreateFirstDropzone handles dropped files", () => {
    const onFiles = vi.fn();
    const { container } = render(<CreateFirstDropzone onFiles={onFiles} />);
    const zone = container.firstChild as HTMLElement;
    const file = new File(["x"], "a.txt");
    fireEvent.drop(zone, { dataTransfer: { files: [file] } });
    expect(onFiles).toHaveBeenCalled();
  });
});

describe("Status pages", () => {
  it("NotFoundPage renders code and home link", () => {
    render(<NotFoundPage />);
    expect(screen.getByText("404")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Back to home" })).toHaveAttribute("href", "/");
  });
  it("MaintenancePage shows eta", () => {
    render(<MaintenancePage eta="Back in 30 minutes" />);
    expect(screen.getByText("We'll be back soon")).toBeInTheDocument();
    expect(screen.getByText("Back in 30 minutes")).toBeInTheDocument();
  });
  it("ComingSoonPage captures email", () => {
    const onNotify = vi.fn();
    render(<ComingSoonPage onNotify={onNotify} />);
    fireEvent.change(screen.getByLabelText("Email address"), { target: { value: "a@b.com" } });
    fireEvent.click(screen.getByRole("button", { name: "Notify me" }));
    expect(onNotify).toHaveBeenCalledWith("a@b.com");
    expect(screen.getByText(/We'll be in touch/)).toBeInTheDocument();
  });
});

describe("restored tests (recovered from worker patches)", () => {
  const EmptyState = EmptyStateWorker;
  const ErrorPage = ErrorPageWorker;
  const AppShell = AppShellWorker;
  it("renders nav items and topbar title", () => {
    render(<AppShell navItems={[{ label: "Home" }, { label: "Reports" }]} topbarTitle="Overview" user={{ name: "Ada Lovelace" }}>content</AppShell>);
    expect(screen.getAllByRole("navigation", { name: "Dashboard" }).length).toBeGreaterThan(0);
    expect(screen.getAllByText("Reports").length).toBeGreaterThan(0);
    expect(screen.getByText("Overview")).toBeInTheDocument();
    expect(screen.getByText("content")).toBeInTheDocument();
  });

  it("toggles the mobile drawer", () => {
    render(<AppShell navItems={[{ label: "Home" }]}>x</AppShell>);
    const toggle = screen.getByRole("button", { name: /toggle menu/i });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
  });

  it("EmptyState fires its action", () => {
    const onAction = vi.fn();
    render(<EmptyState title="Empty" actionLabel="Create" onAction={onAction} />);
    fireEvent.click(screen.getByRole("button", { name: "Create" }));
    expect(onAction).toHaveBeenCalled();
  });

  it("ErrorPage fires retry", () => {
    const onRetry = vi.fn();
    render(<ErrorPage onRetry={onRetry} />);
    fireEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(onRetry).toHaveBeenCalled();
  });
});
