import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import {
  ApprovalQueueWidget, ContributionHeatmap, DayAgendaWidget, ForecastWidget, FunnelSteps, GoalRingCard, KpiStrip,
  PeriodSwitchCard, QuickActionsGrid, RatingBreakdownWidget, RevenueMixWidget, ServiceStatusPanel, SetupChecklistWidget,
  StreakWidget, TargetPaceWidget, TeamAvailabilityBoard, TodoWidget, TopItemsWidget, UsageMeterPanel, WorldClockPanel,
} from "../src";
import { FunnelStepsWorker } from "../src/components/funnel-steps-worker";

describe("metric widgets", () => {
  it("KpiStrip selects a metric and words the delta", () => {
    const onValueChange = vi.fn();
    render(<KpiStrip onValueChange={onValueChange} kpis={[{ id: "a", label: "Revenue", value: "$12k", delta: 4 }, { id: "b", label: "Churn", value: "2%", delta: 1, invert: true }]} />);
    expect(screen.getByRole("tab", { name: /Revenue/ })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("worse")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("tab", { name: /Churn/ }));
    expect(onValueChange).toHaveBeenCalledWith("b");
  });
  it("GoalRingCard steps up and down and reports the goal", () => {
    const onValueChange = vi.fn();
    render(<GoalRingCard label="Water" goal={3} defaultValue={2} step={1} unit="L" onValueChange={onValueChange} />);
    expect(screen.getByRole("progressbar", { name: "Water" })).toHaveAttribute("aria-valuenow", "2");
    fireEvent.click(screen.getByRole("button", { name: "Add 1" }));
    expect(onValueChange).toHaveBeenCalledWith(3);
    expect(screen.getByText("Goal reached")).toBeInTheDocument();
  });
  it("TargetPaceWidget says ahead or behind", () => {
    const { rerender } = render(<TargetPaceWidget label="Sales" actual={60} target={100} elapsed={0.5} />);
    expect(screen.getByText(/Ahead by 10/)).toBeInTheDocument();
    rerender(<TargetPaceWidget label="Sales" actual={30} target={100} elapsed={0.5} />);
    expect(screen.getByText(/Behind by 20/)).toBeInTheDocument();
  });
  it("PeriodSwitchCard switches the number and supports arrow keys", () => {
    render(<PeriodSwitchCard title="Visits" periods={[{ id: "7", label: "7d", value: "1.2k", series: [1, 3, 2] }, { id: "30", label: "30d", value: "9.8k", delta: 5, series: [2, 4, 8] }]} />);
    expect(screen.getByText("1.2k")).toBeInTheDocument();
    fireEvent.keyDown(screen.getByRole("tablist"), { key: "ArrowRight" });
    expect(screen.getByText("9.8k")).toBeInTheDocument();
    expect(screen.getByText(/Up 5%/)).toBeInTheDocument();
  });
  it("UsageMeterPanel warns, counts what is left and offers upgrade when over", () => {
    const onUpgrade = vi.fn();
    render(<UsageMeterPanel onUpgrade={onUpgrade} meters={[{ id: "a", label: "Seats", used: 9, limit: 10 }, { id: "b", label: "Storage", used: 12, limit: 10, unit: "GB" }, { id: "c", label: "Calls", used: 1, limit: 10 }]} />);
    expect(screen.getByText("1 left")).toBeInTheDocument();
    expect(screen.getByText("2 GB over the limit")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Upgrade" }));
    expect(onUpgrade).toHaveBeenCalledWith("b");
    expect(screen.getAllByRole("progressbar")).toHaveLength(3);
  });
  it("RevenueMixWidget sorts by size and shows percentages", () => {
    render(<RevenueMixWidget parts={[{ id: "a", label: "Small", value: 10 }, { id: "b", label: "Large", value: 90 }]} />);
    expect(screen.getByRole("img")).toHaveAttribute("aria-label", "Large 90%, Small 10%");
  });
  it("TopItemsWidget limits then expands", () => {
    const items = Array.from({ length: 7 }, (_, i) => ({ id: String(i), label: `Item ${i}`, value: i * 10 }));
    render(<TopItemsWidget heading="Pages" items={items} limit={3} />);
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
    fireEvent.click(screen.getByRole("button", { name: "Show all 7" }));
    expect(screen.getAllByRole("listitem")).toHaveLength(7);
  });
  it("RatingBreakdownWidget averages and filters", () => {
    const onFilterChange = vi.fn();
    render(<RatingBreakdownWidget counts={[0, 0, 0, 5, 5]} onFilterChange={onFilterChange} />);
    expect(screen.getByText("4.5")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "5 stars, 5 ratings" }));
    expect(onFilterChange).toHaveBeenCalledWith(5);
    fireEvent.click(screen.getByRole("button", { name: "5 stars, 5 ratings" }));
    expect(onFilterChange).toHaveBeenLastCalledWith(null);
  });
  it("ContributionHeatmap names cells by date and selects", () => {
    const onCellSelect = vi.fn();
    render(<ContributionHeatmap values={[0, 2, 4, 1, 0, 0, 3, 8]} startDate="2026-01-01" unit="commits" onCellSelect={onCellSelect} />);
    expect(screen.getByText("18 commits in total")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("gridcell", { name: "2026-01-03: 4 commits" }));
    expect(onCellSelect).toHaveBeenCalledWith(2, 4);
    expect(screen.getByText("2026-01-03: 4 commits")).toBeInTheDocument();
  });
});

describe("time and place widgets", () => {
  it("WorldClockPanel formats zones from a fixed time and flips the hour cycle", () => {
    const now = new Date("2026-03-10T12:00:00Z");
    render(<WorldClockPanel now={now} zones={[{ id: "l", label: "London", timeZone: "Europe/London" }, { id: "t", label: "Tokyo", timeZone: "Asia/Tokyo" }, { id: "n", label: "New York", timeZone: "America/New_York" }]} />);
    expect(screen.getByText("12:00")).toBeInTheDocument();
    expect(screen.getByText("21:00")).toBeInTheDocument();
    expect(screen.getByText("Tokyo").parentElement).toHaveTextContent("Same day");
    fireEvent.click(screen.getByRole("button", { name: "24 hour" }));
    expect(screen.getByText("09:00 PM")).toBeInTheDocument();
  });
  it("ForecastWidget converts units", () => {
    render(<ForecastWidget place="Pune" tempC={30} summary="Sunny" days={[{ label: "Tue", highC: 32, lowC: 20, summary: "Clear" }]} />);
    expect(screen.getByText("30\u00B0")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "\u00B0F" }));
    expect(screen.getByText("86\u00B0")).toBeInTheDocument();
    expect(screen.getByText("90\u00B0")).toBeInTheDocument();
  });
  it("DayAgendaWidget marks the running event, the next one and free time", () => {
    const onEventSelect = vi.fn();
    render(<DayAgendaWidget now="10:30" onEventSelect={onEventSelect} events={[{ id: "a", title: "Standup", start: "10:00", end: "11:00" }, { id: "b", title: "Review", start: "13:00", end: "14:00" }]} />);
    expect(screen.getByText("Now")).toBeInTheDocument();
    expect(screen.getByText("in 150m")).toBeInTheDocument();
    expect(screen.getByText("2h free")).toBeInTheDocument();
    fireEvent.click(screen.getByText("Review"));
    expect(onEventSelect).toHaveBeenCalledWith("b");
  });
});

describe("action widgets", () => {
  it("TodoWidget adds, ticks and clears", () => {
    render(<TodoWidget defaultItems={[{ id: "1", text: "Email", done: false }]} />);
    expect(screen.getByText("1 left")).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("New task"), { target: { value: "Call" } });
    fireEvent.submit(screen.getByLabelText("New task").closest("form")!);
    expect(screen.getByText("2 left")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("checkbox", { name: /Email/ }));
    expect(screen.getByText("1 left")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Clear done" }));
    expect(screen.queryByText("Email")).toBeNull();
  });
  it("QuickActionsGrid runs actions and skips disabled ones", () => {
    const onAction = vi.fn();
    render(<QuickActionsGrid onAction={onAction} actions={[{ id: "n", label: "New", icon: <i />, badge: 3 }, { id: "x", label: "Export", icon: <i />, disabled: true }]} />);
    fireEvent.click(screen.getByRole("button", { name: /New/ }));
    expect(onAction).toHaveBeenCalledWith("n");
    expect(screen.getByRole("button", { name: /Export/ })).toBeDisabled();
  });
  it("SetupChecklistWidget opens the first open step and tracks progress", () => {
    const onStepAction = vi.fn();
    render(<SetupChecklistWidget onStepAction={onStepAction} steps={[{ id: "a", title: "Profile", description: "Add a photo", actionLabel: "Add" }, { id: "b", title: "Invite", description: "Add people", actionLabel: "Send invites" }]} defaultDone={["a"]} />);
    expect(screen.getByText("1 of 2")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Send invites" }));
    expect(onStepAction).toHaveBeenCalledWith("b");
    fireEvent.click(screen.getByRole("checkbox", { name: "Mark Invite done" }));
    expect(screen.getByText("2 of 2")).toBeInTheDocument();
  });
  it("ApprovalQueueWidget approves and rejects through callbacks", async () => {
    const onApprove = vi.fn(); const onReject = vi.fn();
    render(<ApprovalQueueWidget onApprove={onApprove} onReject={onReject} requests={[{ id: "1", requester: "Ada L", title: "Laptop" }, { id: "2", requester: "Bo K", title: "Travel" }]} />);
    expect(screen.getByText("2 pending")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Approve Laptop" }));
    fireEvent.click(screen.getByRole("button", { name: "Reject Travel" }));
    expect(onApprove).toHaveBeenCalledWith("1");
    expect(onReject).toHaveBeenCalledWith("2");
    expect(screen.getByText("0 pending")).toBeInTheDocument();
  });
});

describe("status widgets", () => {
  it("TeamAvailabilityBoard filters by status", () => {
    render(<TeamAvailabilityBoard members={[{ id: "1", name: "Ada L", status: "available" }, { id: "2", name: "Bo K", status: "busy", note: "In a call" }]} />);
    fireEvent.click(screen.getByRole("button", { name: /^Busy \d/ }));
    expect(screen.queryByText("Ada L")).toBeNull();
    expect(screen.getByText("In a call")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /^Away \d/ }));
    expect(screen.getByText("No one is away")).toBeInTheDocument();
  });
  it("ServiceStatusPanel words the banner from the worst state and sorts problems first", () => {
    render(<ServiceStatusPanel services={[{ id: "a", name: "API", state: "operational" }, { id: "b", name: "Search", state: "outage" }, { id: "c", name: "Mail", state: "degraded" }]} />);
    expect(screen.getByRole("status")).toHaveTextContent("Outage affecting 2 services");
    const rows = screen.getAllByRole("listitem");
    expect(within(rows[0]).getByText("Search")).toBeInTheDocument();
  });
  it("StreakWidget shows best badge and the next milestone", () => {
    const { rerender } = render(<StreakWidget streak={5} best={5} week={[true, true, true, true, true, false, false]} />);
    expect(screen.getByText("Personal best")).toBeInTheDocument();
    expect(screen.getByText("2 days to a 7 day streak")).toBeInTheDocument();
    rerender(<StreakWidget streak={2} best={9} week={[false, false, false, false, false, true, true]} />);
    expect(screen.getByText("Best 9")).toBeInTheDocument();
    expect(screen.getAllByRole("img", { name: /done/ })).toHaveLength(2);
  });
});

describe("restored tests (recovered from worker patches)", () => {
  const FunnelSteps = FunnelStepsWorker;
  it("FunnelSteps computes step conversion and flags the biggest drop", () => {
    render(<FunnelSteps steps={[{ id: "1", label: "Visit", count: 1000 }, { id: "2", label: "Signup", count: 400 }, { id: "3", label: "Pay", count: 300 }]} />);
    expect(screen.getByText(/40% of previous step/)).toBeInTheDocument();
    expect(screen.getByText(/75% of previous step/)).toBeInTheDocument();
    expect(screen.getAllByText("Biggest drop")).toHaveLength(1);
  });
});
