import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { BoardColumnHeader } from "../src/components/board-column-header";
import { TaskCard } from "../src/components/task-card";
import { SwimlaneHeaderRow } from "../src/components/swimlane-header-row";
import { SubtaskProgressRow } from "../src/components/subtask-progress-row";
import { SprintBurndown } from "../src/components/sprint-burndown";
import { MilestoneMarkerRow } from "../src/components/milestone-marker-row";
import { GanttBarRow } from "../src/components/gantt-bar-row";
import { BacklogItemRow } from "../src/components/backlog-item-row";
import { TaskPriorityPicker } from "../src/components/task-priority-picker";
import { TimeTrackingTile } from "../src/components/time-tracking-tile";
import { ProjectHealthChip } from "../src/components/project-health-chip";
import { DependencyLinkChip } from "../src/components/dependency-link-chip";

describe("BoardColumnHeader", () => {
  it("flags counts over the WIP limit and adds", () => {
    const onAdd = vi.fn();
    render(<BoardColumnHeader title="In progress" count={4} wipLimit={3} onAdd={onAdd} />);
    expect(screen.getByLabelText("4 cards, over the WIP limit of 3")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Add card to In progress" }));
    expect(onAdd).toHaveBeenCalled();
  });
});

describe("TaskCard", () => {
  it("renders ticket, labels, due date and fires click", () => {
    const onClick = vi.fn();
    render(<TaskCard title="Migrate blocks" ticket="GOAT-128" labels={[{ text: "frontend" }]} assignee="Bandi Maya" dueDate="Fri 5" overdue onClick={onClick} />);
    expect(screen.getByText("GOAT-128")).toBeInTheDocument();
    expect(screen.getByText("frontend")).toBeInTheDocument();
    expect(screen.getByText("Fri 5").className).toContain("text-destructive");
    fireEvent.click(screen.getByRole("button", { name: /Migrate blocks/ }));
    expect(onClick).toHaveBeenCalled();
  });
});

describe("SwimlaneHeaderRow", () => {
  it("collapses and expands", () => {
    const onToggle = vi.fn();
    render(<SwimlaneHeaderRow title="Backend" count={6} owner="Priya Rao" onToggle={onToggle} />);
    const btn = screen.getByRole("button", { name: /Backend/ });
    expect(btn).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(btn);
    expect(onToggle).toHaveBeenCalledWith(false);
    expect(screen.getByText("6 cards")).toBeInTheDocument();
  });
});

describe("SubtaskProgressRow", () => {
  it("shows the bar and toggles a subtask", () => {
    const onToggle = vi.fn();
    render(<SubtaskProgressRow subtasks={[{ id: "1", title: "Schema", done: true }, { id: "2", title: "UI", done: false }]} onToggle={onToggle} />);
    expect(screen.getByRole("progressbar", { name: "Subtasks done" })).toHaveAttribute("aria-valuenow", "50");
    expect(screen.getByText("1/2")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("checkbox", { name: "UI" }));
    expect(onToggle).toHaveBeenCalledWith("2", true);
  });
});

describe("SprintBurndown", () => {
  it("labels remaining vs ideal", () => {
    render(<SprintBurndown remaining={[40, 20]} ideal={[40, 10]} sprint="Sprint 24" range="1-12 Dec" />);
    expect(screen.getByRole("img", { name: "Burndown: 20 points remaining, behind the ideal line" })).toBeInTheDocument();
    expect(screen.getByText("20 pts left")).toBeInTheDocument();
  });
});

describe("MilestoneMarkerRow", () => {
  it("renders markers with dates", () => {
    render(<MilestoneMarkerRow milestones={[{ id: "m1", title: "Beta", date: "5 Dec", status: "current" }]} />);
    expect(screen.getByText("Beta")).toBeInTheDocument();
    expect(screen.getByText("5 Dec")).toBeInTheDocument();
  });
});

describe("GanttBarRow", () => {
  it("positions the bar and clamps progress", () => {
    render(<GanttBarRow label="Migration" start={2} span={6} windowDays={14} progress={140} range="3-9 Dec" />);
    expect(screen.getByRole("img", { name: "Migration: 3-9 Dec, 100% done" })).toBeInTheDocument();
  });
});

describe("BacklogItemRow", () => {
  it("shows estimate and selects", () => {
    const onSelect = vi.fn();
    render(<BacklogItemRow title="Bulk import" ticket="GOAT-201" estimate={5} priority="high" onSelect={onSelect} />);
    expect(screen.getByLabelText("5 points")).toBeInTheDocument();
    expect(screen.getByLabelText("Drag to reorder")).toBeInTheDocument();
    fireEvent.click(screen.getByLabelText("Select GOAT-201"));
    expect(onSelect).toHaveBeenCalledWith(true);
  });
});

describe("TaskPriorityPicker", () => {
  it("picks a priority", () => {
    const onChange = vi.fn();
    render(<TaskPriorityPicker value="medium" onChange={onChange} />);
    expect(screen.getByRole("radio", { name: "Medium" })).toHaveAttribute("aria-checked", "true");
    fireEvent.click(screen.getByRole("radio", { name: "Urgent" }));
    expect(onChange).toHaveBeenCalledWith("urgent");
  });
});

describe("TimeTrackingTile", () => {
  it("starts and stops", () => {
    const onToggle = vi.fn();
    render(<TimeTrackingTile title="Migrate blocks" elapsed="01:24:10" running={false} onToggle={onToggle} todayTotal="5h 20m today" />);
    fireEvent.click(screen.getByRole("button", { name: "Start" }));
    expect(onToggle).toHaveBeenCalledWith(true);
    expect(screen.getByText("01:24:10")).toBeInTheDocument();
  });
});

describe("ProjectHealthChip", () => {
  it("shows health and reason", () => {
    render(<ProjectHealthChip health="at-risk" reason="2 blockers" />);
    expect(screen.getByText(/At risk/)).toBeInTheDocument();
    expect(screen.getByText(/2 blockers/)).toBeInTheDocument();
  });
});

describe("DependencyLinkChip", () => {
  it("opens and removes the link", () => {
    const onOpen = vi.fn();
    const onRemove = vi.fn();
    render(<DependencyLinkChip ticket="GOAT-120" title="Auth migration" kind="blocked-by" onOpen={onOpen} onRemove={onRemove} />);
    expect(screen.getByText("Blocked by")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /GOAT-120 Auth migration/ }));
    expect(onOpen).toHaveBeenCalledWith("GOAT-120");
    fireEvent.click(screen.getByRole("button", { name: "Remove link to GOAT-120" }));
    expect(onRemove).toHaveBeenCalled();
  });
});
