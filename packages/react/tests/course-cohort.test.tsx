import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { LessonDripReleaseRow, CohortStartCountdownChip, AssignmentSubmissionStatusRow, StudentProgressCohortTile, LiveSessionReplayRow, QuizPassMarkRow, CertificateEligibilityChip, DiscussionThreadUnansweredRow, CourseRefundWindowRow, MentorOfficeHoursSlotRow, ModuleCompletionStepRow, StudentFeedbackScoreTile } from "../src";

describe("LessonDripReleaseRow", () => {
  it("says Released or the release date", () => {
    const { rerender } = render(<LessonDripReleaseRow lesson="Intro" status="released" />);
    expect(screen.getByText("Released")).toBeInTheDocument();
    rerender(<LessonDripReleaseRow lesson="Week 2" status="scheduled" releaseOn="Mar 12" />);
    expect(screen.getByText("Releases Mar 12")).toBeInTheDocument();
  });
});
describe("CohortStartCountdownChip", () => {
  it("writes each state", () => {
    const { rerender } = render(<CohortStartCountdownChip daysToStart={9} />);
    expect(screen.getByText("Starts in 9 days")).toBeInTheDocument();
    rerender(<CohortStartCountdownChip daysToStart={1} />);
    expect(screen.getByText("Starts in 1 day")).toBeInTheDocument();
    rerender(<CohortStartCountdownChip daysToStart={0} />);
    expect(screen.getByText("Starts today")).toBeInTheDocument();
    rerender(<CohortStartCountdownChip daysToStart={-4} />);
    expect(screen.getByText("Cohort started")).toBeInTheDocument();
  });
});
describe("AssignmentSubmissionStatusRow", () => {
  it("writes each status and the grade", () => {
    const { rerender } = render(<AssignmentSubmissionStatusRow assignment="Essay" status="notStarted" />);
    expect(screen.getByText("Not started")).toBeInTheDocument();
    rerender(<AssignmentSubmissionStatusRow assignment="Essay" status="submitted" />);
    expect(screen.getByText("Submitted")).toBeInTheDocument();
    rerender(<AssignmentSubmissionStatusRow assignment="Essay" status="late" />);
    expect(screen.getByText("Late")).toBeInTheDocument();
    rerender(<AssignmentSubmissionStatusRow assignment="Essay" status="graded" grade="18 of 20" />);
    expect(screen.getByText("Graded")).toBeInTheDocument();
    expect(screen.getByText("Grade 18 of 20")).toBeInTheDocument();
  });
});
describe("StudentProgressCohortTile", () => {
  it("shows the count and a progressbar", () => {
    render(<StudentProgressCohortTile finished={18} students={24} />);
    expect(screen.getByText("18 of 24 students finished")).toBeInTheDocument();
    expect(screen.getByText("75%")).toBeInTheDocument();
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "18");
  });
});
describe("LiveSessionReplayRow", () => {
  it("watches or says Processing", () => {
    const f = vi.fn();
    const { rerender } = render(<LiveSessionReplayRow session="Q and A" date="Mar 5" length="58 min" ready onWatch={f} />);
    fireEvent.click(screen.getByRole("button", { name: "Watch Q and A" }));
    expect(f).toHaveBeenCalled();
    rerender(<LiveSessionReplayRow session="Q and A" ready={false} />);
    expect(screen.getByText("Processing")).toBeInTheDocument();
    expect(screen.queryByRole("button")).toBeNull();
  });
});
describe("QuizPassMarkRow", () => {
  it("says Passed, Not passed or Not taken", () => {
    const { rerender } = render(<QuizPassMarkRow quiz="Quiz 1" passMark={70} score={82} />);
    expect(screen.getByText("Passed")).toBeInTheDocument();
    rerender(<QuizPassMarkRow quiz="Quiz 1" passMark={70} score={55} />);
    expect(screen.getByText("Not passed")).toBeInTheDocument();
    rerender(<QuizPassMarkRow quiz="Quiz 1" passMark={70} />);
    expect(screen.getByText("Not taken")).toBeInTheDocument();
    expect(screen.getByText("Pass mark 70%")).toBeInTheDocument();
  });
});
describe("CertificateEligibilityChip", () => {
  it("says modules to go or earned", () => {
    const { rerender } = render(<CertificateEligibilityChip done={5} required={8} />);
    expect(screen.getByText("3 modules to go")).toBeInTheDocument();
    rerender(<CertificateEligibilityChip done={7} required={8} />);
    expect(screen.getByText("1 module to go")).toBeInTheDocument();
    rerender(<CertificateEligibilityChip done={8} required={8} />);
    expect(screen.getByText("Certificate earned")).toBeInTheDocument();
  });
});
describe("DiscussionThreadUnansweredRow", () => {
  it("shows the wait and replies", () => {
    const f = vi.fn();
    const { rerender } = render(<DiscussionThreadUnansweredRow thread="Week 2 question" asker="Maya" hoursWaiting={5} onReply={f} />);
    expect(screen.getByText("Maya · Unanswered for 5 h")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Reply to Week 2 question" }));
    expect(f).toHaveBeenCalled();
    rerender(<DiscussionThreadUnansweredRow thread="Week 2 question" asker="Maya" hoursWaiting={72} />);
    expect(screen.getByText("Maya · Unanswered for 3 days")).toBeInTheDocument();
  });
});
describe("CourseRefundWindowRow", () => {
  it("writes each state", () => {
    const { rerender } = render(<CourseRefundWindowRow daysLeft={10} />);
    expect(screen.getByText("Refund window open 10 more days")).toBeInTheDocument();
    rerender(<CourseRefundWindowRow daysLeft={0} />);
    expect(screen.getByText("Last day for refunds")).toBeInTheDocument();
    rerender(<CourseRefundWindowRow daysLeft={-1} />);
    expect(screen.getByText("Refund window closed")).toBeInTheDocument();
  });
});
describe("MentorOfficeHoursSlotRow", () => {
  it("books or says Booked", () => {
    const f = vi.fn();
    const { rerender } = render(<MentorOfficeHoursSlotRow mentor="Priya" time="Tue 4:00 pm" booked={false} onBook={f} />);
    fireEvent.click(screen.getByRole("button", { name: "Book Priya at Tue 4:00 pm" }));
    expect(f).toHaveBeenCalled();
    rerender(<MentorOfficeHoursSlotRow mentor="Priya" time="Tue 4:00 pm" booked />);
    expect(screen.getByText("Booked")).toBeInTheDocument();
  });
});
describe("ModuleCompletionStepRow", () => {
  it("writes each state", () => {
    const { rerender } = render(<ModuleCompletionStepRow module="Module 1" done={0} total={5} />);
    expect(screen.getByText("Not started")).toBeInTheDocument();
    rerender(<ModuleCompletionStepRow module="Module 1" done={2} total={5} />);
    expect(screen.getByText("In progress")).toBeInTheDocument();
    expect(screen.getByText("2 of 5 lessons")).toBeInTheDocument();
    rerender(<ModuleCompletionStepRow module="Module 1" done={5} total={5} />);
    expect(screen.getByText("Complete")).toBeInTheDocument();
  });
});
describe("StudentFeedbackScoreTile", () => {
  it("shows score and responses", () => {
    const { rerender } = render(<StudentFeedbackScoreTile score={4.62} responses={18} />);
    expect(screen.getByText("4.6 out of 5")).toBeInTheDocument();
    expect(screen.getByText("18 responses")).toBeInTheDocument();
    rerender(<StudentFeedbackScoreTile score={5} responses={1} />);
    expect(screen.getByText("1 response")).toBeInTheDocument();
  });
});
