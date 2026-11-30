import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ClassRosterRow, AttendanceGrid, GradebookCell, letterGrade, AssignmentCard, TimetableBlock, ReportCardSummary, MeetingSlotPicker, StudentProgressTimeline, CurriculumUnitCard, BoardAnnouncementItem, ExamScheduleRow, LeaveRequestCard } from "../src";

describe("ClassRosterRow", () => {
  it("shows roll, flag and attendance and selects", () => {
    const onSelect = vi.fn();
    render(<ClassRosterRow name="Maya Rao" rollNumber="12" guardian="Anil" attendance={68} flagged onSelect={onSelect} />);
    expect(screen.getByText("Roll 12, Anil")).toBeInTheDocument();
    expect(screen.getByText("Needs attention")).toBeInTheDocument();
    expect(screen.getByText("68%")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button"));
    expect(onSelect).toHaveBeenCalled();
  });
});

describe("AttendanceGrid", () => {
  it("labels cells and cycles marks", () => {
    const onMark = vi.fn();
    render(<AttendanceGrid days={["Mon", "Tue"]} students={[{ id: "1", name: "Maya", marks: ["present", null] }]} onMark={onMark} />);
    fireEvent.click(screen.getByRole("button", { name: "Maya, Mon: Present" }));
    expect(onMark).toHaveBeenLastCalledWith("1", 0, "late");
    fireEvent.click(screen.getByRole("button", { name: "Maya, Tue: Not marked" }));
    expect(onMark).toHaveBeenLastCalledWith("1", 1, "present");
  });
  it("wraps from excused to empty", () => {
    const onMark = vi.fn();
    render(<AttendanceGrid days={["Mon"]} students={[{ id: "1", name: "M", marks: ["excused"] }]} onMark={onMark} />);
    fireEvent.click(screen.getByRole("button"));
    expect(onMark).toHaveBeenCalledWith("1", 0, null);
  });
});

describe("GradebookCell", () => {
  it("commits valid scores, rejects over max and clears on empty", () => {
    const onScoreChange = vi.fn();
    render(<GradebookCell label="Maya, Quiz" score={null} max={20} onScoreChange={onScoreChange} />);
    const input = screen.getByLabelText("Maya, Quiz");
    fireEvent.change(input, { target: { value: "25" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(onScoreChange).not.toHaveBeenCalled();
    expect(screen.getByRole("alert")).toHaveTextContent("0 to 20");
    fireEvent.change(input, { target: { value: "18" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(onScoreChange).toHaveBeenCalledWith(18);
    fireEvent.change(input, { target: { value: "" } });
    fireEvent.blur(input);
    expect(onScoreChange).toHaveBeenLastCalledWith(null);
  });
  it("derives letter grades", () => {
    expect(letterGrade(95)).toBe("A");
    expect(letterGrade(85)).toBe("B");
    expect(letterGrade(59)).toBe("F");
    render(<GradebookCell label="x" score={17} max={20} onScoreChange={() => {}} />);
    expect(screen.getByText("B")).toBeInTheDocument();
  });
});

describe("AssignmentCard", () => {
  const base = { title: "Essay", subject: "English", today: "2026-11-29" };
  it("derives the due state from today", () => {
    const { rerender } = render(<AssignmentCard {...base} due="2026-11-27" state="todo" />);
    expect(screen.getByText("Overdue by 2 days")).toBeInTheDocument();
    rerender(<AssignmentCard {...base} due="2026-11-29" state="todo" />);
    expect(screen.getByText("Due today")).toBeInTheDocument();
    rerender(<AssignmentCard {...base} due="2026-11-30" state="todo" />);
    expect(screen.getByText("Due in 1 day")).toBeInTheDocument();
    rerender(<AssignmentCard {...base} due="2026-12-20" state="todo" />);
    expect(screen.getByText("Due 2026-12-20")).toBeInTheDocument();
    rerender(<AssignmentCard {...base} due="2026-11-20" state="graded" grade="A-" />);
    expect(screen.queryByText(/Overdue/)).toBeNull();
    expect(screen.getByText("A-")).toBeInTheDocument();
  });
});

describe("TimetableBlock", () => {
  it("sizes height by duration and marks current", () => {
    render(<TimetableBlock subject="Physics" start="09:00" end="10:30" hourHeight={60} current />);
    const el = screen.getByRole("listitem");
    expect(el.style.height).toBe("88px");
    expect(el).toHaveAttribute("aria-current", "time");
  });
});

describe("ReportCardSummary", () => {
  it("computes the overall average and grade", () => {
    render(<ReportCardSummary student="Maya" term="T2" results={[{ subject: "Math", score: 90, classAverage: 70 }, { subject: "Eng", score: 80 }]} teacherNote="Good term" />);
    expect(screen.getByText("85.0%")).toBeInTheDocument();
    expect(screen.getByText("Overall B")).toBeInTheDocument();
    expect(screen.getByText("Class average 70%")).toBeInTheDocument();
    expect(screen.getByText("Good term")).toBeInTheDocument();
  });
});

describe("MeetingSlotPicker", () => {
  it("disables booked slots and picks a free one", () => {
    const onValueChange = vi.fn();
    render(<MeetingSlotPicker teacher="Ms. Iyer" date="Fri" value={null} onValueChange={onValueChange} slots={[{ id: "1", time: "4:00 PM" }, { id: "2", time: "4:10 PM", booked: true }]} />);
    expect(screen.getByRole("radio", { name: /4:10 PM/ })).toBeDisabled();
    fireEvent.click(screen.getByRole("radio", { name: "4:00 PM" }));
    expect(onValueChange).toHaveBeenCalledWith("1");
  });
});

describe("StudentProgressTimeline", () => {
  it("names each event kind", () => {
    render(<StudentProgressTimeline events={[{ id: "1", kind: "concern", title: "Late", date: "Nov 1" }, { id: "2", kind: "award", title: "Prize", date: "Oct 1" }]} />);
    expect(screen.getByText("Concern:")).toBeInTheDocument();
    expect(screen.getByText("Award:")).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
  });
});

describe("CurriculumUnitCard", () => {
  it("counts done lessons and toggles", () => {
    const onToggleLesson = vi.fn();
    render(<CurriculumUnitCard title="Fractions" span="W3" lessons={[{ id: "1", title: "A", done: true }, { id: "2", title: "B", done: false }]} onToggleLesson={onToggleLesson} />);
    expect(screen.getByText("1/2")).toBeInTheDocument();
    fireEvent.click(screen.getByLabelText("B"));
    expect(onToggleLesson).toHaveBeenCalledWith("2");
  });
});

describe("BoardAnnouncementItem", () => {
  it("collapses long text and expands", () => {
    render(<BoardAnnouncementItem title="T" audience="All" author="P" date="Nov" pinned previewLength={10} body="This is a long announcement body." />);
    expect(screen.getByText("Pinned")).toBeInTheDocument();
    expect(screen.queryByText("This is a long announcement body.")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Read more" }));
    expect(screen.getByText("This is a long announcement body.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Show less" })).toHaveAttribute("aria-expanded", "true");
  });
});

describe("ExamScheduleRow", () => {
  it("shows days away and done state", () => {
    const { rerender } = render(<ExamScheduleRow subject="Math" date="2026-12-01" time="09:00" duration={120} today="2026-11-29" />);
    expect(screen.getByText("In 2 days")).toBeInTheDocument();
    rerender(<ExamScheduleRow subject="Math" date="2026-11-30" time="09:00" duration={120} today="2026-11-29" />);
    expect(screen.getByText("Tomorrow")).toBeInTheDocument();
    rerender(<ExamScheduleRow subject="Math" date="2026-11-20" time="09:00" duration={120} today="2026-11-29" />);
    expect(screen.getByText("Done")).toBeInTheDocument();
  });
});

describe("LeaveRequestCard", () => {
  it("offers decisions only while pending", () => {
    const onApprove = vi.fn(), onDecline = vi.fn();
    const { rerender } = render(<LeaveRequestCard student="Maya" dates="Dec 9" days={1} reason="Event" requestedBy="Anil" status="pending" onApprove={onApprove} onDecline={onDecline} />);
    expect(screen.getByText("1 day", { exact: false })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Approve" }));
    fireEvent.click(screen.getByRole("button", { name: "Decline" }));
    expect(onApprove).toHaveBeenCalled();
    expect(onDecline).toHaveBeenCalled();
    rerender(<LeaveRequestCard student="Maya" dates="Dec 9" days={1} reason="Event" requestedBy="Anil" status="approved" onApprove={onApprove} onDecline={onDecline} />);
    expect(screen.queryByRole("button", { name: "Approve" })).toBeNull();
  });
});
