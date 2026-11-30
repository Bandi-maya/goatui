import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { LessonListRow } from "../src/components/lesson-list-row";
import { ModuleRingTile } from "../src/components/module-ring-tile";
import { QuizResultRow } from "../src/components/quiz-result-row";
import { CertificateEarnedTile } from "../src/components/certificate-earned-tile";
import { StudentQuestionRow } from "../src/components/student-question-row";
import { DripUnlockRow } from "../src/components/drip-unlock-row";
import { CohortRankRow } from "../src/components/cohort-rank-row";
import { SubmissionStatusRow } from "../src/components/submission-status-row";
import { StarSplitBars } from "../src/components/star-split-bars";
import { CourseRevenueTile } from "../src/components/course-revenue-tile";
import { CompletionFunnelRow } from "../src/components/completion-funnel-row";
import { WatchHeatStrip } from "../src/components/watch-heat-strip";

describe("course family", () => {
  it("LessonListRow words the state, shows watched for the current lesson and disables locked ones", () => {
    const fn = vi.fn();
    const { rerender } = render(<LessonListRow lesson="Intro to layout" index={2} duration="8 min" state="current" watched={40} onClick={fn} />);
    expect(screen.getByText("Video, 8 min, 40% watched")).toBeTruthy();
    expect(screen.getByText("In progress")).toBeTruthy();
    expect(screen.getByRole("button").getAttribute("aria-current")).toBe("step");
    fireEvent.click(screen.getByRole("button"));
    expect(fn).toHaveBeenCalled();
    rerender(<LessonListRow lesson="x" index={3} duration="5 min" kind="quiz" state="locked" />);
    expect((screen.getByRole("button") as HTMLButtonElement).disabled).toBe(true);
    expect(screen.getByText("Locked")).toBeTruthy();
    expect(screen.getByText("Quiz, 5 min")).toBeTruthy();
    rerender(<LessonListRow lesson="x" index={1} duration="5 min" state="done" />);
    expect(screen.getByText("Done")).toBeTruthy();
  });
  it("ModuleRingTile sets progressbar values and says complete", () => {
    const { rerender } = render(<ModuleRingTile module="Module 2" done={3} total={8} minutesLeft={42} />);
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("38");
    expect(screen.getByText("3 of 8 lessons")).toBeTruthy();
    expect(screen.getByText("42 min left")).toBeTruthy();
    rerender(<ModuleRingTile module="Module 2" done={8} total={8} />);
    expect(screen.getByText("Module complete")).toBeTruthy();
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("100");
  });
  it("QuizResultRow words pass and fail and wires Retry", () => {
    const fn = vi.fn();
    const { rerender } = render(<QuizResultRow quiz="Module 1 quiz" score={55} attempt={2} onRetry={fn} />);
    expect(screen.getByText("Not passed")).toBeTruthy();
    expect(screen.getByText("55%")).toBeTruthy();
    expect(screen.getByText("Attempt 2, pass mark 70%")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Retry quiz" }));
    expect(fn).toHaveBeenCalled();
    rerender(<QuizResultRow quiz="Module 1 quiz" score={90} />);
    expect(screen.getByText("Passed")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
  });
  it("CertificateEarnedTile shows earned date with Download, or what is left", () => {
    const fn = vi.fn();
    const { rerender } = render(<CertificateEarnedTile course="Intro to Design" student="Maya Rao" earned earnedOn="14 Mar 2026" onDownload={fn} />);
    expect(screen.getByText("Earned 14 Mar 2026")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Download" }));
    expect(fn).toHaveBeenCalled();
    rerender(<CertificateEarnedTile course="Intro to Design" student="Maya Rao" earned={false} lessonsLeft={3} />);
    expect(screen.getByText("Locked, 3 lessons left")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
  });
  it("StudentQuestionRow words replies and answered state", () => {
    const { rerender } = render(<StudentQuestionRow student="Tom Ellis" question="Why use flex here?" lesson="Layout basics" age="2 h ago" replies={0} answered={false} />);
    expect(screen.getByText("Needs answer")).toBeTruthy();
    expect(screen.getByText("On Layout basics, no replies")).toBeTruthy();
    rerender(<StudentQuestionRow student="Tom Ellis" question="q" lesson="Layout basics" age="1 d ago" replies={3} answered />);
    expect(screen.getByText("Answered")).toBeTruthy();
    expect(screen.getByText("On Layout basics, 3 replies")).toBeTruthy();
  });
  it("DripUnlockRow words unlocked, tomorrow and days", () => {
    const { rerender } = render(<DripUnlockRow module="Module 4" unlockOn="Mon 18 Mar" daysUntil={5} />);
    expect(screen.getByText("Unlocks in 5 days")).toBeTruthy();
    rerender(<DripUnlockRow module="Module 4" unlockOn="Mon 18 Mar" daysUntil={1} />);
    expect(screen.getByText("Unlocks tomorrow")).toBeTruthy();
    rerender(<DripUnlockRow module="Module 4" unlockOn="Mon 18 Mar" daysUntil={0} />);
    expect(screen.getByText("Unlocked")).toBeTruthy();
  });
  it("CohortRankRow words the move and tags you", () => {
    const { rerender } = render(<CohortRankRow rank={2} name="Priya N" points={1280} change={2} you />);
    expect(screen.getByText("Up 2")).toBeTruthy();
    expect(screen.getByText("You")).toBeTruthy();
    expect(screen.getByText("1,280 pts")).toBeTruthy();
    expect(screen.getByLabelText("Rank 2")).toBeTruthy();
    rerender(<CohortRankRow rank={5} name="Sam" points={900} change={-1} />);
    expect(screen.getByText("Down 1")).toBeTruthy();
    rerender(<CohortRankRow rank={6} name="Sam" points={800} />);
    expect(screen.getByText("No change")).toBeTruthy();
  });
  it("SubmissionStatusRow words every status and shows the grade when graded", () => {
    const { rerender } = render(<SubmissionStatusRow assignment="Landing page" status="not-submitted" due="Fri 15 Mar" />);
    expect(screen.getByRole("status").textContent).toBe("Not submitted");
    expect(screen.getByText("Due Fri 15 Mar")).toBeTruthy();
    rerender(<SubmissionStatusRow assignment="Landing page" status="graded" due="Fri 15 Mar" grade="88/100" />);
    expect(screen.getByText("88/100")).toBeTruthy();
    expect(screen.getByRole("status").textContent).toBe("Graded");
    rerender(<SubmissionStatusRow assignment="Landing page" status="resubmit" due="Fri 15 Mar" grade="88/100" />);
    expect(screen.getByRole("status").textContent).toBe("Resubmit");
    expect(screen.queryByText("88/100")).toBeNull();
  });
  it("StarSplitBars computes the average, total and percents", () => {
    render(<StarSplitBars counts={[120, 60, 20, 8, 4]} />);
    expect(screen.getByText("4.3")).toBeTruthy();
    expect(screen.getByText(/212 ratings/)).toBeTruthy();
    expect(screen.getByText("120, 57% Top")).toBeTruthy();
    expect(screen.getByText("1 star")).toBeTruthy();
    expect(screen.getAllByRole("listitem").length).toBe(5);
  });
  it("CourseRevenueTile words the change and average per student", () => {
    const { rerender } = render(<CourseRevenueTile course="Intro to Design" revenue={5600} previous={5000} students={70} />);
    expect(screen.getByText("$5,600")).toBeTruthy();
    expect(screen.getByText("Up 12% on last month")).toBeTruthy();
    expect(screen.getByText("70 students, $80 each")).toBeTruthy();
    rerender(<CourseRevenueTile course="x" revenue={4000} previous={5000} students={50} />);
    expect(screen.getByText("Down 20% on last month")).toBeTruthy();
  });
  it("CompletionFunnelRow shows percent of enrolled and the drop", () => {
    const { rerender } = render(<CompletionFunnelRow stage="Finished module 2" count={162} enrolled={300} previous={200} />);
    expect(screen.getByText("162 students, 54%")).toBeTruthy();
    expect(screen.getByText("Lost 38, 19% of the stage before")).toBeTruthy();
    rerender(<CompletionFunnelRow stage="Enrolled" count={300} enrolled={300} previous={300} />);
    expect(screen.getByText("No one lost since the stage before")).toBeTruthy();
  });
  it("WatchHeatStrip names the most watched start and the biggest drop", () => {
    render(<WatchHeatStrip video="Layout basics" segments={[90, 95, 80, 40, 38, 30]} />);
    expect(screen.getByText("Layout basics")).toBeTruthy();
    expect(screen.getByRole("img").getAttribute("aria-label")).toBe("Watch time by segment, most watched at 0:30");
    expect(screen.getByText("Most watched from 0:30. Biggest drop at 1:30, down 40 points.")).toBeTruthy();
    expect(screen.getByText("3:00")).toBeTruthy();
  });
});
