import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { LiftOperatingHoursRow } from "../src/components/lift-operating-hours-row";
import { TrailGroomingStatusRow } from "../src/components/trail-grooming-status-row";
import { VerticalDescentTotalTile } from "../src/components/vertical-descent-total-tile";
import { SnowConditionsTile } from "../src/components/snow-conditions-tile";
import { LiftTicketValidityRow } from "../src/components/lift-ticket-validity-row";
import { RunDifficultyListRow } from "../src/components/run-difficulty-list-row";
import { RentalGearFittingRow } from "../src/components/rental-gear-fitting-row";
import { SkiSchoolLessonRow } from "../src/components/ski-school-lesson-row";
import { AvalancheDangerLevelRow } from "../src/components/avalanche-danger-level-row";
import { ApresMeetupRow } from "../src/components/apres-meetup-row";
import { GroupLocationCheckInRow } from "../src/components/group-location-check-in-row";
import { LockerAssignmentRow } from "../src/components/locker-assignment-row";

describe("ski resort", () => {
  it("lift status", () => {
    render(<LiftOperatingHoursRow status="hold" />);
    expect(screen.getByText("On hold")).toBeTruthy();
  });
  it("trail surface", () => {
    render(<TrailGroomingStatusRow surface="icy" />);
    expect(screen.getByText("icy")).toBeTruthy();
  });
  it("vertical total", () => {
    render(<VerticalDescentTotalTile metres={12345} runs={20} />);
    expect(screen.getByText("12,345 m")).toBeTruthy();
    expect(screen.getByText("20 runs")).toBeTruthy();
  });
  it("snow tile", () => {
    render(<SnowConditionsTile baseCm={100} newCm={5} />);
    expect(screen.getByText("100 cm")).toBeTruthy();
    expect(screen.getByText("5 cm")).toBeTruthy();
  });
  it("ticket validity states", () => {
    const { rerender } = render(<LiftTicketValidityRow daysLeft={0} />);
    expect(screen.getByText("Expired")).toBeTruthy();
    rerender(<LiftTicketValidityRow daysLeft={1} />);
    expect(screen.getByText("Last day")).toBeTruthy();
    rerender(<LiftTicketValidityRow daysLeft={3} />);
    expect(screen.getByText("3 days left")).toBeTruthy();
  });
  it("run difficulty", () => {
    render(<RunDifficultyListRow difficulty="red" open={false} />);
    expect(screen.getByRole("img", { name: "red run" })).toBeTruthy();
    expect(screen.getByText("Closed")).toBeTruthy();
  });
  it("gear fitting toggles", () => {
    const fn = vi.fn();
    render(<RentalGearFittingRow onFittedChange={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Mark fitted" }));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Fitted" })).toBeTruthy();
  });
  it("lesson full disables book", () => {
    const fn = vi.fn();
    const { rerender } = render(<SkiSchoolLessonRow onBook={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Book" }));
    expect(fn).toHaveBeenCalledOnce();
    rerender(<SkiSchoolLessonRow spotsLeft={0} onBook={fn} />);
    expect((screen.getByRole("button", { name: "Full" }) as HTMLButtonElement).disabled).toBe(true);
  });
  it("avalanche level", () => {
    render(<AvalancheDangerLevelRow level={4} />);
    expect(screen.getByRole("img", { name: "Danger level 4 of 5, High" })).toBeTruthy();
  });
  it("apres join count", () => {
    render(<ApresMeetupRow going={6} />);
    expect(screen.getByText(/6 going/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "I'm in" }));
    expect(screen.getByText(/7 going/)).toBeTruthy();
  });
  it("check-in overdue ping", () => {
    const fn = vi.fn();
    const { rerender } = render(<GroupLocationCheckInRow minutesAgo={10} onPing={fn} />);
    expect(screen.queryByRole("button", { name: "Ping" })).toBeNull();
    rerender(<GroupLocationCheckInRow minutesAgo={60} onPing={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Ping" }));
    expect(fn).toHaveBeenCalledOnce();
  });
  it("locker", () => {
    render(<LockerAssignmentRow lockerNo="C-9" />);
    expect(screen.getByText("C-9")).toBeTruthy();
  });
});
