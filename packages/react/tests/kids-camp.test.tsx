import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { CampWeekAgeGroupRow, AuthorisedPickupPersonRow, KitListRow, SiblingDiscountRowHx as SiblingDiscountRow, MedicalFormStatusRow, CoachRatioRow, DailyActivityPlanRow, EndOfWeekShowcaseRow, CampLunchArrangementRow, CampPhotoConsentRow, CampBuddyRequestRow, CampSwimLevelRow } from "../src";

describe("CampWeekAgeGroupRow", () => {
  it("shows week and age group", () => {
    render(<CampWeekAgeGroupRow week="Week 3" ageGroup="Ages 6 to 8" />);
    expect(screen.getByText("Week 3")).toBeInTheDocument();
    expect(screen.getByText("Ages 6 to 8")).toBeInTheDocument();
  });
});
describe("AuthorisedPickupPersonRow", () => {
  it("says Approved or Awaiting approval", () => {
    const { rerender } = render(<AuthorisedPickupPersonRow name="Sam" approved />);
    expect(screen.getByText("Approved")).toBeInTheDocument();
    rerender(<AuthorisedPickupPersonRow name="Sam" approved={false} />);
    expect(screen.getByText("Awaiting approval")).toBeInTheDocument();
  });
});
describe("KitListRow", () => {
  it("counts packed items", () => {
    render(<KitListRow items={[{ name: "Cap", packed: true }, { name: "Towel", packed: false }]} />);
    expect(screen.getByText(/1 of 2 packed/)).toBeInTheDocument();
    expect(screen.getByText("Packed")).toBeInTheDocument();
    expect(screen.getByText("To pack")).toBeInTheDocument();
  });
});
describe("SiblingDiscountRow", () => {
  it("says Discount applied or Not applied", () => {
    const { rerender } = render(<SiblingDiscountRow discount="10% off" siblings={2} applied />);
    expect(screen.getByText("Discount applied")).toBeInTheDocument();
    expect(screen.getByText("2 children registered")).toBeInTheDocument();
    rerender(<SiblingDiscountRow discount="10% off" siblings={1} applied={false} />);
    expect(screen.getByText("Not applied")).toBeInTheDocument();
    expect(screen.getByText("1 child registered")).toBeInTheDocument();
  });
});
describe("MedicalFormStatusRow", () => {
  it("names each status", () => {
    const { rerender } = render(<MedicalFormStatusRow status="complete" />);
    expect(screen.getByText("Form complete")).toBeInTheDocument();
    rerender(<MedicalFormStatusRow status="incomplete" />);
    expect(screen.getByText("Form incomplete")).toBeInTheDocument();
    rerender(<MedicalFormStatusRow status="notStarted" />);
    expect(screen.getByText("Not started")).toBeInTheDocument();
  });
});
describe("CoachRatioRow", () => {
  it("shows coach and ratio", () => {
    render(<CoachRatioRow coach="Priya N." ratio="1 coach to 8 children" />);
    expect(screen.getByText("Priya N.")).toBeInTheDocument();
    expect(screen.getByText("1 coach to 8 children")).toBeInTheDocument();
  });
});
describe("DailyActivityPlanRow", () => {
  it("lists activities with times", () => {
    render(<DailyActivityPlanRow day="Monday" activities={[{ time: "9:00", name: "Warm up" }, { time: "10:30", name: "Swim skills" }]} />);
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.getByText("10:30")).toBeInTheDocument();
  });
});
describe("EndOfWeekShowcaseRow", () => {
  it("adds to calendar", () => {
    const f = vi.fn();
    render(<EndOfWeekShowcaseRow showcase="Friday showcase" when="Fri 3 pm" onAddToCalendar={f} />);
    fireEvent.click(screen.getByRole("button", { name: "Add to calendar" }));
    expect(f).toHaveBeenCalled();
  });
});
describe("CampLunchArrangementRow", () => {
  it("names each arrangement", () => {
    const { rerender } = render(<CampLunchArrangementRow lunch="packed" />);
    expect(screen.getByText("Packed lunch")).toBeInTheDocument();
    rerender(<CampLunchArrangementRow lunch="provided" />);
    expect(screen.getByText("Lunch provided")).toBeInTheDocument();
    rerender(<CampLunchArrangementRow lunch="none" />);
    expect(screen.getByText("No lunch")).toBeInTheDocument();
  });
});
describe("CampPhotoConsentRow", () => {
  it("is a switch with words", () => {
    const f = vi.fn();
    render(<CampPhotoConsentRow allowed={false} onAllowedChange={f} />);
    expect(screen.getByText("Photos not allowed")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("switch"));
    expect(f).toHaveBeenCalledWith(true);
  });
});
describe("CampBuddyRequestRow", () => {
  it("says Buddy requested or No request", () => {
    const { rerender } = render(<CampBuddyRequestRow child="Ava" buddy="Noor" />);
    expect(screen.getByText("Buddy requested")).toBeInTheDocument();
    expect(screen.getByText("With Noor")).toBeInTheDocument();
    rerender(<CampBuddyRequestRow child="Ava" />);
    expect(screen.getByText("No request")).toBeInTheDocument();
  });
});
describe("CampSwimLevelRow", () => {
  it("names each level", () => {
    const { rerender } = render(<CampSwimLevelRow level="beginner" />);
    expect(screen.getByText("Beginner")).toBeInTheDocument();
    rerender(<CampSwimLevelRow level="improver" />);
    expect(screen.getByText("Improver")).toBeInTheDocument();
    rerender(<CampSwimLevelRow level="confident" />);
    expect(screen.getByText("Confident swimmer")).toBeInTheDocument();
  });
});
