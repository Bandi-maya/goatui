import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { LessonSlotRow, InstructorAvailabilityRow, LessonProgressSkillRow, TheoryTestPrepScoreRow, PracticalTestDateRowHx as PracticalTestDateRow, LessonPickupLocationRow, LessonPackageBalanceRow, CancellationNoticeWindowRow, VehicleTransmissionChoiceRow, MockTestResultRow, LearnerPermitStatusRow, InstructorFeedbackNoteRow } from "../src";

describe("LessonSlotRow", () => {
  it("books an open slot and words the others", () => {
    const f = vi.fn();
    const { rerender } = render(<LessonSlotRow time="Tue 4:00 pm" length="1 hour" status="open" onBook={f} />);
    fireEvent.click(screen.getByRole("button", { name: "Book Tue 4:00 pm" }));
    expect(f).toHaveBeenCalled();
    rerender(<LessonSlotRow time="Tue 4:00 pm" length="1 hour" status="booked" />);
    expect(screen.getByText("Booked")).toBeInTheDocument();
    rerender(<LessonSlotRow time="Tue 4:00 pm" length="1 hour" status="yours" />);
    expect(screen.getByText("Your lesson")).toBeInTheDocument();
  });
});
describe("InstructorAvailabilityRow", () => {
  it("writes each status", () => {
    const { rerender } = render(<InstructorAvailabilityRow instructor="Sam" nextFree="Tue 4:00 pm" status="available" />);
    expect(screen.getByText("Available")).toBeInTheDocument();
    expect(screen.getByText("Next free Tue 4:00 pm")).toBeInTheDocument();
    rerender(<InstructorAvailabilityRow instructor="Sam" status="limited" />);
    expect(screen.getByText("Few slots left")).toBeInTheDocument();
    rerender(<InstructorAvailabilityRow instructor="Sam" nextFree="x" status="full" />);
    expect(screen.getByText("Fully booked")).toBeInTheDocument();
    expect(screen.queryByText(/Next free/)).toBeNull();
  });
});
describe("LessonProgressSkillRow", () => {
  it("writes each level", () => {
    const { rerender } = render(<LessonProgressSkillRow skill="Parallel parking" level="learning" />);
    expect(screen.getByText("Learning")).toBeInTheDocument();
    rerender(<LessonProgressSkillRow skill="x" level="practising" />);
    expect(screen.getByText("Practising")).toBeInTheDocument();
    rerender(<LessonProgressSkillRow skill="x" level="confident" />);
    expect(screen.getByText("Confident")).toBeInTheDocument();
  });
});
describe("TheoryTestPrepScoreRow", () => {
  it("says pass level or below", () => {
    const { rerender } = render(<TheoryTestPrepScoreRow set="Set 4" correct={44} total={50} passAt={43} />);
    expect(screen.getByText("Pass level")).toBeInTheDocument();
    expect(screen.getByText("44 of 50 correct · pass at 43")).toBeInTheDocument();
    rerender(<TheoryTestPrepScoreRow set="Set 4" correct={40} total={50} passAt={43} />);
    expect(screen.getByText("Below pass level")).toBeInTheDocument();
  });
});
describe("PracticalTestDateRow", () => {
  it("writes the countdown", () => {
    const { rerender } = render(<PracticalTestDateRow date="Mar 28" centre="Northside centre" daysTo={12} />);
    expect(screen.getByText("In 12 days")).toBeInTheDocument();
    expect(screen.getByText("Northside centre")).toBeInTheDocument();
    rerender(<PracticalTestDateRow date="Mar 28" daysTo={1} />);
    expect(screen.getByText("In 1 day")).toBeInTheDocument();
    rerender(<PracticalTestDateRow date="Mar 28" daysTo={0} />);
    expect(screen.getByText("Test today")).toBeInTheDocument();
    rerender(<PracticalTestDateRow date="Mar 28" daysTo={-2} />);
    expect(screen.getByText("Test date passed")).toBeInTheDocument();
  });
});
describe("LessonPickupLocationRow", () => {
  it("changes the place", () => {
    const f = vi.fn();
    render(<LessonPickupLocationRow place="14 Elm Street" note="Wait by the side door" onPlaceChange={f} />);
    expect(screen.getByText("14 Elm Street")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Change pickup location" }));
    expect(f).toHaveBeenCalled();
  });
});
describe("LessonPackageBalanceRow", () => {
  it("says how many are left", () => {
    const { rerender } = render(<LessonPackageBalanceRow name="10 lesson pack" left={7} total={10} />);
    expect(screen.getByText("7 of 10 lessons left")).toBeInTheDocument();
    expect(screen.getByText("Plenty left")).toBeInTheDocument();
    rerender(<LessonPackageBalanceRow name="x" left={2} total={10} />);
    expect(screen.getByText("Running low")).toBeInTheDocument();
    rerender(<LessonPackageBalanceRow name="x" left={0} total={10} />);
    expect(screen.getByText("Used up")).toBeInTheDocument();
  });
});
describe("CancellationNoticeWindowRow", () => {
  it("says free or fee may apply", () => {
    const { rerender } = render(<CancellationNoticeWindowRow noticeHours={48} hoursToLesson={72} />);
    expect(screen.getByText("Free to cancel")).toBeInTheDocument();
    expect(screen.getByText("48 hours notice needed")).toBeInTheDocument();
    rerender(<CancellationNoticeWindowRow noticeHours={48} hoursToLesson={20} />);
    expect(screen.getByText("Late cancellation fee may apply")).toBeInTheDocument();
  });
});
describe("VehicleTransmissionChoiceRow", () => {
  it("is a radio group", () => {
    const f = vi.fn();
    render(<VehicleTransmissionChoiceRow value="manual" onValueChange={f} />);
    expect(screen.getByRole("radio", { name: "Manual" })).toHaveAttribute("aria-checked", "true");
    fireEvent.click(screen.getByRole("radio", { name: "Automatic" }));
    expect(f).toHaveBeenCalledWith("automatic");
  });
});
describe("MockTestResultRow", () => {
  it("says Pass or Fail", () => {
    const { rerender } = render(<MockTestResultRow test="Mock test 2" date="Mar 9" faults={4} faultLimit={15} />);
    expect(screen.getByText("Pass")).toBeInTheDocument();
    expect(screen.getByText("4 faults · limit 15 · Mar 9")).toBeInTheDocument();
    rerender(<MockTestResultRow test="x" faults={1} faultLimit={0} />);
    expect(screen.getByText("Fail")).toBeInTheDocument();
    expect(screen.getByText("1 fault · limit 0")).toBeInTheDocument();
  });
});
describe("LearnerPermitStatusRow", () => {
  it("writes each status", () => {
    const { rerender } = render(<LearnerPermitStatusRow permitNumber="LP-48213" status="valid" expiresOn="Nov 2027" />);
    expect(screen.getByText("Valid")).toBeInTheDocument();
    expect(screen.getByText("Expires Nov 2027")).toBeInTheDocument();
    rerender(<LearnerPermitStatusRow permitNumber="x" status="expiring" />);
    expect(screen.getByText("Expiring soon")).toBeInTheDocument();
    rerender(<LearnerPermitStatusRow permitNumber="x" status="expired" />);
    expect(screen.getByText("Expired")).toBeInTheDocument();
  });
});
describe("InstructorFeedbackNoteRow", () => {
  it("shows instructor, date and note", () => {
    render(<InstructorFeedbackNoteRow instructor="Sam" date="Mar 5" note="Check mirrors earlier at junctions." />);
    expect(screen.getByText("Sam · Mar 5")).toBeInTheDocument();
    expect(screen.getByText("Check mirrors earlier at junctions.")).toBeInTheDocument();
  });
});
