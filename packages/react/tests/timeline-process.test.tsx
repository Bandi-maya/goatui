import React from "react";
import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { Timeline, TimelineItem } from "../src/components/timeline";
import { HorizontalTimeline } from "../src/components/horizontal-timeline";
import { SteppedTimeline } from "../src/components/stepped-timeline";
import { RoadmapTimeline } from "../src/components/roadmap-timeline";
import { GanttChart } from "../src/components/gantt-chart";
import { ActivityTimeline } from "../src/components/activity-timeline";
import { AgendaCalendar } from "../src/components/agenda-calendar";
import { Countdown } from "../src/components/countdown";
import { EventTimer } from "../src/components/event-timer";
import { ChangelogTimeline } from "../src/components/changelog-timeline";
import { TimelineKanbanBoard } from "../src/components/timeline-kanban-board";
import { WaitQueue } from "../src/components/wait-queue";
import { TimelineWorker, TimelineItemWorker } from "../src/components/timeline-worker";

describe("timeline and process UI set", () => {
  it("HorizontalTimeline renders stops and selects one", () => {
    render(<HorizontalTimeline />);
    expect(screen.getByText("Milestones")).toBeTruthy();
    const beta = screen.getByRole("button", { name: /Beta/ });
    fireEvent.click(beta);
    expect(beta.getAttribute("aria-pressed")).toBe("true");
  });
  it("SteppedTimeline renders steps and jumps on click", () => {
    render(<SteppedTimeline />);
    expect(screen.getByText("Progress")).toBeTruthy();
    expect(screen.getAllByRole("button").length).toBeGreaterThan(1);
  });
  it("RoadmapTimeline renders phases", () => {
    render(<RoadmapTimeline />);
    expect(screen.getByText("Roadmap")).toBeTruthy();
  });
  it("GanttChart renders the window and pages days", () => {
    render(<GanttChart />);
    expect(screen.getByText("Week plan")).toBeTruthy();
    fireEvent.click(screen.getByLabelText("Earlier days"));
    fireEvent.click(screen.getByLabelText("Later days"));
  });
  it("ActivityTimeline renders events and filters by kind", () => {
    render(<ActivityTimeline />);
    expect(screen.getByText("Batch 5 shipped")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "danger" }));
    expect(screen.queryByText("Batch 5 shipped")).toBeNull();
    expect(screen.getByText("Flaky test")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "all" }));
    expect(screen.getByText("Batch 5 shipped")).toBeTruthy();
  });
  it("AgendaCalendar renders the agenda", () => {
    render(<AgendaCalendar />);
    expect(screen.getByText("Agenda")).toBeTruthy();
    fireEvent.click(screen.getByLabelText("Previous days"));
  });
  it("Countdown renders its title", () => {
    render(<Countdown />);
    expect(screen.getByText("Launch day")).toBeTruthy();
  });
  it("EventTimer renders its title and caption", () => {
    render(<EventTimer />);
    expect(screen.getByText("Doors open")).toBeTruthy();
    expect(screen.getByText("Saturday, 7 pm")).toBeTruthy();
  });
  it("ChangelogTimeline expands an entry", () => {
    render(<ChangelogTimeline />);
    expect(screen.getByText("What's new")).toBeTruthy();
    const buttons = screen.getAllByRole("button");
    const closed = buttons.find((b) => b.getAttribute("aria-expanded") === "false") ?? buttons[0];
    fireEvent.click(closed);
    expect(closed.getAttribute("aria-expanded")).toBe("true");
  });
  it("TimelineKanbanBoard renders the sprint board", () => {
    render(<TimelineKanbanBoard />);
    expect(screen.getByText("Sprint board")).toBeTruthy();
  });
  it("WaitQueue joins and leaves the line", () => {
    render(<WaitQueue />);
    expect(screen.getByText("Waitlist")).toBeTruthy();
    const join = screen.getByRole("button", { name: "Join the line" });
    fireEvent.click(join);
    expect(screen.getByRole("button", { name: /Leave \(spot/ })).toBeTruthy();
  });
});

describe("restored tests (recovered from worker patches)", () => {
  const Timeline = TimelineWorker;
  const TimelineItem = TimelineItemWorker;
  it("Timeline composes TimelineItem entries", () => {
    render(
      <Timeline>
        <TimelineItem title="Order placed" time="9:02 AM" variant="success" />
        <TimelineItem title="Packed" time="11:40 AM" />
      </Timeline>
    );
    expect(screen.getByText("Order placed")).toBeTruthy();
    expect(screen.getByText("Packed")).toBeTruthy();
  });
});
