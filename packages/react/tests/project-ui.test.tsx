import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { PriorityChips, AssigneeStack, LabelPicker, IssueCard, SprintBoardHeader, BurndownMini, RoadmapLane, BacklogList, TaskDetailPanel } from "../src";

describe("kanban and project UI", () => {
  it("PriorityChips selects and clears", () => {
    const fn = vi.fn();
    render(<PriorityChips onValueChange={fn} />);
    fireEvent.click(screen.getByRole("radio", { name: /high/ }));
    expect(fn).toHaveBeenLastCalledWith("high");
    fireEvent.click(screen.getByRole("radio", { name: /high/ }));
    expect(fn).toHaveBeenLastCalledWith(null);
  });
  it("AssigneeStack shows initials and an overflow count", () => {
    const fn = vi.fn();
    render(<AssigneeStack onOverflowClick={fn} max={2} people={[{ id: "1", name: "Ada Lovelace" }, { id: "2", name: "Grace Hopper" }, { id: "3", name: "Alan Turing" }]} />);
    expect(screen.getByText("AL")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "1 more assignees" }));
    expect(fn).toHaveBeenCalled();
  });
  it("LabelPicker pins chosen labels and filters the rest", () => {
    const fn = vi.fn();
    render(<LabelPicker onValueChange={fn} labels={[{ id: "b", name: "Bug", color: "#e11" }, { id: "f", name: "Feature", color: "#1a1" }]} />);
    fireEvent.click(screen.getByRole("button", { name: "Bug" }));
    expect(fn).toHaveBeenCalledWith(["b"]);
    expect(screen.getByRole("button", { name: "Remove Bug" })).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Filter labels"), { target: { value: "zzz" } });
    expect(screen.getByText("No labels.")).toBeInTheDocument();
  });
  it("IssueCard renders as a button only when onOpen is set", () => {
    const fn = vi.fn();
    const { rerender } = render(<IssueCard issueKey="G-1" title="Fix login" priority="high" points={3} />);
    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.getByLabelText("Priority high")).toBeInTheDocument();
    rerender(<IssueCard issueKey="G-1" title="Fix login" onOpen={fn} />);
    fireEvent.click(screen.getByRole("button"));
    expect(fn).toHaveBeenCalled();
  });
  it("SprintBoardHeader reports progress", () => {
    render(<SprintBoardHeader name="Sprint 12" range="Nov 24 to Dec 7" done={6} total={12} daysLeft={1} />);
    expect(screen.getByRole("progressbar", { name: "Sprint progress" })).toHaveAttribute("aria-valuenow", "6");
    expect(screen.getByText("1 day left")).toBeInTheDocument();
    expect(screen.getByText("6 of 12 issues done, 50%")).toBeInTheDocument();
  });
  it("BurndownMini gives a verdict", () => {
    render(<BurndownMini totalDays={10} remaining={[40, 30, 20]} />);
    expect(screen.getByRole("img", { name: /Ahead by 12 pts/ })).toBeInTheDocument();
  });
  it("RoadmapLane stacks overlapping items into rows", () => {
    render(<RoadmapLane columns={["Jan", "Feb", "Mar"]} current={1} items={[{ id: "a", label: "Alpha", start: 0, span: 2 }, { id: "b", label: "Beta", start: 1, span: 2, progress: 0.5 }]} />);
    expect(screen.getByLabelText("Roadmap items").querySelectorAll("li")).toHaveLength(2);
    expect(screen.getByRole("img", { name: "Beta, 50 percent" })).toBeInTheDocument();
  });
  it("BacklogList moves rows and reports the order", () => {
    const fn = vi.fn();
    render(<BacklogList onReorder={fn} items={[{ id: "a", key: "G-1", title: "First", points: 2 }, { id: "b", key: "G-2", title: "Second", points: 3 }]} />);
    expect(screen.getByRole("button", { name: "Move First up" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Move First down" }));
    expect(fn).toHaveBeenCalledWith(["b", "a"]);
    expect(screen.getByText("5 pts")).toBeInTheDocument();
  });
  it("TaskDetailPanel toggles subtasks and closes on Escape", () => {
    const close = vi.fn();
    render(<TaskDetailPanel issueKey="G-1" title="Ship" status="In progress" onClose={close} defaultSubtasks={[{ id: "1", title: "Write", done: false }, { id: "2", title: "Test", done: true }]} />);
    expect(screen.getByText("1/2")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("checkbox", { name: "Write" }));
    expect(screen.getByText("2/2")).toBeInTheDocument();
    fireEvent.keyDown(screen.getByRole("complementary"), { key: "Escape" });
    expect(close).toHaveBeenCalled();
  });
});
