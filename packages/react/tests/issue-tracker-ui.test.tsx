import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { IssueListRow } from "../src/components/issue-list-row";
import { SprintScopeBar } from "../src/components/sprint-scope-bar";
import { RankHandleRow } from "../src/components/rank-handle-row";
import { PropertyEditList } from "../src/components/property-edit-list";
import { LabelTagField } from "../src/components/label-tag-field";
import { StatusTransitionMenu } from "../src/components/status-transition-menu";
import { VelocityTile } from "../src/components/velocity-tile";
import { MilestoneTrackRow } from "../src/components/milestone-track-row";
import { PointsScaleStepper } from "../src/components/points-scale-stepper";
import { RelatedIssuesList } from "../src/components/related-issues-list";
import { ChangeLogEntry } from "../src/components/change-log-entry";
import { BulkActionBar } from "../src/components/bulk-action-bar";

describe("project management and issue tracker UI", () => {
  it("IssueListRow exposes priority and state to assistive tech and selects", () => {
    const open = vi.fn(), pick = vi.fn();
    render(<IssueListRow issueKey="GO-12" summary="Fix login" priority="urgent" state="doing" assignee="Asha Rao" labels={["bug", "auth"]} onOpenIssue={open} onSelectedChange={pick} />);
    expect(screen.getByRole("img", { name: "urgent priority" })).toBeInTheDocument();
    expect(screen.getByText("In progress")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Asha Rao" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("checkbox", { name: "Select GO-12" }));
    expect(pick).toHaveBeenCalledWith(true);
    fireEvent.click(screen.getByText("Fix login"));
    expect(open).toHaveBeenCalledWith("GO-12");
  });
  it("IssueListRow hides the check box without a handler and shows unassigned", () => {
    render(<IssueListRow issueKey="GO-1" summary="x" />);
    expect(screen.queryByRole("checkbox")).toBeNull();
    expect(screen.getByRole("img", { name: "Unassigned" })).toBeInTheDocument();
  });
  it("SprintScopeBar summarizes counts and handles zero", () => {
    const { rerender } = render(<SprintScopeBar name="Sprint 14" dates="Nov 18 to Dec 2" daysLeft={1} counts={{ done: 6, doing: 2, todo: 2 }} addedPoints={5} />);
    expect(screen.getByRole("img")).toHaveAttribute("aria-label", "60% done. 6 done, 2 in progress, 2 to do");
    expect(screen.getByText(/1 day left/)).toBeInTheDocument();
    expect(screen.getByText("+5 points added")).toBeInTheDocument();
    rerender(<SprintScopeBar name="S" dates="d" daysLeft={0} counts={{ done: 0, doing: 0, todo: 0 }} />);
    expect(screen.getByRole("img")).toHaveAttribute("aria-label", expect.stringContaining("0% done"));
    expect(screen.getByText(/ends today/)).toBeInTheDocument();
  });
  it("RankHandleRow moves by buttons and keys and disables at the ends", () => {
    const fn = vi.fn();
    const { rerender } = render(<ul><RankHandleRow label="Login" rank={2} total={3} onMove={fn} /></ul>);
    fireEvent.click(screen.getByRole("button", { name: "Move Login up" }));
    expect(fn).toHaveBeenLastCalledWith(-1);
    const grip = screen.getByRole("button", { name: /Reorder Login. Rank 2 of 3/ });
    fireEvent.keyDown(grip, { key: "ArrowDown" });
    expect(fn).toHaveBeenLastCalledWith(1);
    rerender(<ul><RankHandleRow label="Login" rank={1} total={3} onMove={fn} /></ul>);
    expect(screen.getByRole("button", { name: "Move Login up" })).toBeDisabled();
    fireEvent.keyDown(screen.getByRole("button", { name: /Reorder Login/ }), { key: "ArrowUp" });
    expect(fn).toHaveBeenCalledTimes(2);
  });
  it("PropertyEditList edits a select row and leaves read only rows alone", () => {
    const fn = vi.fn();
    render(<PropertyEditList onPropertyChange={fn} properties={[{ id: "p", label: "Priority", value: "High", options: ["Low", "High"] }, { id: "c", label: "Created", value: "Nov 2" }]} />);
    expect(screen.getAllByRole("button")).toHaveLength(1);
    fireEvent.click(screen.getByRole("button", { name: "Edit Priority, now High" }));
    fireEvent.change(screen.getByRole("combobox", { name: "Priority" }), { target: { value: "Low" } });
    expect(fn).toHaveBeenCalledWith("p", "Low");
    expect(screen.getByRole("button", { name: "Edit Priority, now Low" })).toBeInTheDocument();
  });
  it("LabelTagField picks, creates and removes labels", () => {
    const fn = vi.fn();
    render(<LabelTagField suggestions={["bug", "ui"]} defaultValue={["bug"]} onValueChange={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Add label" }));
    const box = screen.getByRole("textbox", { name: "Find or create a label" });
    expect(screen.queryByRole("button", { name: "bug" })).toBeNull();
    fireEvent.keyDown(box, { key: "Enter" });
    expect(fn).toHaveBeenLastCalledWith(["bug", "ui"]);
    fireEvent.change(box, { target: { value: "perf" } });
    fireEvent.keyDown(box, { key: "Enter" });
    expect(fn).toHaveBeenLastCalledWith(["bug", "ui", "perf"]);
    fireEvent.keyDown(box, { key: "Backspace" });
    expect(fn).toHaveBeenLastCalledWith(["bug", "ui"]);
    fireEvent.click(screen.getByRole("button", { name: "Remove bug" }));
    expect(fn).toHaveBeenLastCalledWith(["ui"]);
  });
  it("LabelTagField without create refuses unknown labels", () => {
    const fn = vi.fn();
    render(<LabelTagField suggestions={["bug"]} allowCreate={false} onValueChange={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Add label" }));
    const box = screen.getByRole("textbox", { name: "Find or create a label" });
    fireEvent.change(box, { target: { value: "zzz" } });
    fireEvent.keyDown(box, { key: "Enter" });
    expect(fn).not.toHaveBeenCalled();
  });
  it("StatusTransitionMenu only lists allowed next states", () => {
    const fn = vi.fn();
    render(<StatusTransitionMenu defaultValue="todo" onValueChange={fn} />);
    fireEvent.click(screen.getByRole("button", { name: /To do/ }));
    expect(screen.getAllByRole("menuitem").map((n) => n.textContent)).toEqual(["In progress", "Blocked"]);
    fireEvent.click(screen.getByRole("menuitem", { name: "In progress" }));
    expect(fn).toHaveBeenCalledWith("doing");
    expect(screen.queryByRole("menu")).toBeNull();
    expect(screen.getByRole("button", { name: /In progress/ })).toBeInTheDocument();
  });
  it("StatusTransitionMenu closes on Escape", () => {
    render(<StatusTransitionMenu defaultValue="doing" />);
    fireEvent.click(screen.getByRole("button", { name: /In progress/ }));
    fireEvent.keyDown(screen.getAllByRole("menuitem")[0], { key: "Escape" });
    expect(screen.queryByRole("menu")).toBeNull();
  });
  it("VelocityTile averages completed work and gives a table", () => {
    render(<VelocityTile sprints={[{ sprint: "S1", committed: 20, completed: 18 }, { sprint: "S2", committed: 22, completed: 24 }]} />);
    expect(screen.getByText("avg 21 points")).toBeInTheDocument();
    expect(screen.getByRole("table")).toBeInTheDocument();
  });
  it("MilestoneTrackRow clamps progress and writes the health", () => {
    render(<MilestoneTrackRow name="Beta" due="Dec 12" progress={140} health="at-risk" issues={{ closed: 9, total: 12 }} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "100");
    expect(screen.getByText("At risk")).toBeInTheDocument();
    expect(screen.getByText(/9 of 12 issues/)).toBeInTheDocument();
  });
  it("PointsScaleStepper walks the scale and clears at the bottom", () => {
    const fn = vi.fn();
    render(<PointsScaleStepper onValueChange={fn} defaultValue={3} />);
    fireEvent.click(screen.getByRole("button", { name: "Raise estimate" }));
    expect(fn).toHaveBeenLastCalledWith(5);
    for (let n = 0; n < 3; n++) fireEvent.click(screen.getByRole("button", { name: "Lower estimate" }));
    expect(fn).toHaveBeenLastCalledWith(1);
    fireEvent.click(screen.getByRole("button", { name: "Lower estimate" }));
    expect(fn).toHaveBeenLastCalledWith(null);
    expect(screen.getByRole("status")).toHaveTextContent("No estimate");
    expect(screen.getByRole("button", { name: "Lower estimate" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Raise estimate" }));
    expect(screen.getByRole("status")).toHaveTextContent("1 point");
  });
  it("PointsScaleStepper disables raise at the top", () => {
    render(<PointsScaleStepper defaultValue={13} />);
    expect(screen.getByRole("button", { name: "Raise estimate" })).toBeDisabled();
  });
  it("RelatedIssuesList groups by relation, hides empty groups, unlinks", () => {
    const un = vi.fn(), open = vi.fn();
    render(<RelatedIssuesList onUnlink={un} onOpenIssue={open} issues={[{ id: "1", issueKey: "GO-3", summary: "API", relation: "blocked-by", state: "done" }, { id: "2", issueKey: "GO-9", summary: "Docs", relation: "relates-to", state: "todo" }]} />);
    expect(screen.getByText("Blocked by (1)")).toBeInTheDocument();
    expect(screen.queryByText(/^Blocks/)).toBeNull();
    expect(screen.getByText("API").className).toContain("line-through");
    fireEvent.click(screen.getByRole("button", { name: "Unlink GO-9" }));
    expect(un).toHaveBeenCalledWith("2");
    fireEvent.click(screen.getByText("Docs"));
    expect(open).toHaveBeenCalledWith("GO-9");
  });
  it("RelatedIssuesList empty state", () => {
    render(<RelatedIssuesList issues={[]} />);
    expect(screen.getByText("No linked issues.")).toBeInTheDocument();
  });
  it("ChangeLogEntry reads as a sentence and shows comments", () => {
    const { rerender } = render(<ul><ChangeLogEntry actor="Asha Rao" action="changed the status" from="To do" to="In progress" time="2h ago" /></ul>);
    expect(screen.getByText("changed the status")).toBeInTheDocument();
    expect(screen.getByText("In progress")).toBeInTheDocument();
    rerender(<ul><ChangeLogEntry actor="Ravi" time="1h ago" comment="Looks good" /></ul>);
    expect(screen.getByText("commented")).toBeInTheDocument();
    expect(screen.getByText("Looks good")).toBeInTheDocument();
  });
  it("BulkActionBar hides at zero, sets status, and needs a second press to delete", () => {
    const st = vi.fn(), del = vi.fn();
    const { rerender, container } = render(<BulkActionBar count={0} />);
    expect(container.firstChild).toBeNull();
    rerender(<BulkActionBar count={3} onSetStatus={st} onDeleteSelected={del} assignees={["Asha"]} />);
    expect(screen.getByRole("status")).toHaveTextContent("3 selected");
    fireEvent.change(screen.getByLabelText("Set status for selected"), { target: { value: "Done" } });
    expect(st).toHaveBeenCalledWith("Done");
    fireEvent.click(screen.getByRole("button", { name: "Delete" }));
    expect(del).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
    fireEvent.click(screen.getByRole("button", { name: "Delete" }));
    fireEvent.click(screen.getByRole("button", { name: "Confirm delete" }));
    expect(del).toHaveBeenCalledTimes(1);
  });
  it("BulkActionBar resets the confirm step when the selection changes", () => {
    const { rerender } = render(<BulkActionBar count={2} />);
    fireEvent.click(screen.getByRole("button", { name: "Delete" }));
    rerender(<BulkActionBar count={3} />);
    expect(screen.getByRole("button", { name: "Delete" })).toBeInTheDocument();
  });
});
