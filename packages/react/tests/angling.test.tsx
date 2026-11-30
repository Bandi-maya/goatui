import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { CatchLogEntryRow } from "../src/components/catch-log-entry-row";
import { BiteTimeWindowRow } from "../src/components/bite-time-window-row";
import { LicenceExpiryChip } from "../src/components/licence-expiry-chip";
import { BaitChoiceRow } from "../src/components/bait-choice-row";
import { FishingSpotRatingRow } from "../src/components/fishing-spot-rating-row";
import { PersonalBestTile } from "../src/components/personal-best-tile";
import { CatchReleaseSizeRow } from "../src/components/catch-release-size-row";
import { RodGearCheckRow } from "../src/components/rod-gear-check-row";
import { AnglingConditionsChip } from "../src/components/angling-conditions-chip";
import { TripSplitRow } from "../src/components/trip-split-row";
import { FishSpeciesIdRow } from "../src/components/fish-species-id-row";
import { SeasonClosureNoticeRow } from "../src/components/season-closure-notice-row";

describe("angling family", () => {
  it("CatchLogEntryRow words released and kept and edits", () => {
    const fn = vi.fn();
    const { rerender } = render(<CatchLogEntryRow species="Trout" lengthCm={38} weightKg={0.9} spot="Pool" time="06:40" released onEdit={fn} />);
    expect(screen.getByText("Trout, 38 cm, 0.9 kg")).toBeTruthy();
    expect(screen.getByText("Released")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Edit entry" }));
    expect(fn).toHaveBeenCalledTimes(1);
    rerender(<CatchLogEntryRow species="Perch" lengthCm={27} spot="Bank" time="09:15" released={false} />);
    expect(screen.getByText("Kept")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
  });
  it("BiteTimeWindowRow words tide and rating", () => {
    const { rerender } = render(<BiteTimeWindowRow label="Dawn" start="05:30" end="07:30" tide="rising" rating="good" />);
    expect(screen.getByText("05:30 to 07:30, Rising tide")).toBeTruthy();
    expect(screen.getByText("Good bite time")).toBeTruthy();
    rerender(<BiteTimeWindowRow label="Dawn" start="a" end="b" tide="low" rating="slow" />);
    expect(screen.getByText("Slow bite time")).toBeTruthy();
    rerender(<BiteTimeWindowRow label="Dawn" start="a" end="b" tide="falling" rating="fair" />);
    expect(screen.getByText("Fair bite time")).toBeTruthy();
  });
  it("LicenceExpiryChip words valid, soon, today and expired", () => {
    const { rerender } = render(<LicenceExpiryChip name="Rod licence" daysLeft={120} />);
    expect(screen.getByText("Valid")).toBeTruthy();
    rerender(<LicenceExpiryChip name="x" daysLeft={12} />);
    expect(screen.getByText("Expires in 12 days")).toBeTruthy();
    rerender(<LicenceExpiryChip name="x" daysLeft={0} />);
    expect(screen.getByText("Expires today")).toBeTruthy();
    rerender(<LicenceExpiryChip name="x" daysLeft={-1} />);
    expect(screen.getByText("Expired 1 day ago")).toBeTruthy();
    rerender(<LicenceExpiryChip name="x" daysLeft={45} warnAt={60} />);
    expect(screen.getByText("Expires in 45 days")).toBeTruthy();
  });
  it("BaitChoiceRow toggles selection uncontrolled and reports", () => {
    const fn = vi.fn();
    render(<BaitChoiceRow bait="Spoon" kind="lure" size="7 cm" casts={8} bites={3} onSelectedChange={fn} />);
    expect(screen.getByText("Lure, 7 cm")).toBeTruthy();
    expect(screen.getByText("3 bites from 8 casts")).toBeTruthy();
    const b = screen.getByRole("button", { name: "Use this bait" });
    expect(b.getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(b);
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Selected" }).getAttribute("aria-pressed")).toBe("true");
  });
  it("BaitChoiceRow stays controlled", () => {
    render(<BaitChoiceRow bait="Worm" kind="live" casts={1} bites={1} selected={false} />);
    fireEvent.click(screen.getByRole("button"));
    expect(screen.getByRole("button", { name: "Use this bait" })).toBeTruthy();
    expect(screen.getByText("1 bite from 1 cast")).toBeTruthy();
  });
  it("FishingSpotRatingRow words the rating and clamps", () => {
    const { rerender } = render(<FishingSpotRatingRow spot="Pool" rating={4} visits={9} note="shade" />);
    expect(screen.getByText("4 of 5")).toBeTruthy();
    expect(screen.getByText("9 visits, shade")).toBeTruthy();
    rerender(<FishingSpotRatingRow spot="Pool" rating={9} visits={1} />);
    expect(screen.getByText("5 of 5")).toBeTruthy();
    expect(screen.getByText("1 visit")).toBeTruthy();
  });
  it("PersonalBestTile compares with the previous best", () => {
    const { rerender } = render(<PersonalBestTile species="Trout" lengthCm={52} weightKg={1.8} date="Sat" spot="Pool" previousCm={48} />);
    expect(screen.getByText("Up 4 cm on your previous best")).toBeTruthy();
    rerender(<PersonalBestTile species="Trout" lengthCm={50} date="Sat" spot="Pool" previousCm={52} />);
    expect(screen.getByText("Down 2 cm on your previous best")).toBeTruthy();
    rerender(<PersonalBestTile species="Trout" lengthCm={50} date="Sat" spot="Pool" previousCm={50} />);
    expect(screen.getByText("Level with your previous best")).toBeTruthy();
    rerender(<PersonalBestTile species="Trout" lengthCm={50} date="Sat" spot="Pool" />);
    expect(screen.queryByText(/previous best/)).toBeNull();
  });
  it("CatchReleaseSizeRow words keep, under and over slot", () => {
    const { rerender } = render(<CatchReleaseSizeRow species="Trout" lengthCm={38} minCm={30} maxCm={45} />);
    expect(screen.getByText("Within keep size")).toBeTruthy();
    expect(screen.getByText(/Keep range 30 to 45 cm/)).toBeTruthy();
    rerender(<CatchReleaseSizeRow species="Pike" lengthCm={52} minCm={60} />);
    expect(screen.getByText("Under keep size, release")).toBeTruthy();
    rerender(<CatchReleaseSizeRow species="Trout" lengthCm={50} minCm={30} maxCm={45} />);
    expect(screen.getByText("Over slot, release")).toBeTruthy();
  });
  it("RodGearCheckRow toggles ready and reports", () => {
    const fn = vi.fn();
    render(<RodGearCheckRow item="Rod" detail="Guides clear" onReadyChange={fn} />);
    expect(screen.getByText("Not checked")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Mark as ready" }));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByText("Ready")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Ready, undo" }));
    expect(fn).toHaveBeenLastCalledWith(false);
  });
  it("AnglingConditionsChip words good, breezy and rough", () => {
    const { rerender } = render(<AnglingConditionsChip tempC={16} windKph={9} rain={false} />);
    expect(screen.getByText("Good conditions")).toBeTruthy();
    expect(screen.getByText("16 C, wind 9 km/h")).toBeTruthy();
    rerender(<AnglingConditionsChip tempC={12} windKph={22} rain />);
    expect(screen.getByText("Breezy")).toBeTruthy();
    rerender(<AnglingConditionsChip tempC={10} windKph={38} rain={false} />);
    expect(screen.getByText("Rough conditions")).toBeTruthy();
    rerender(<AnglingConditionsChip tempC={10} windKph={38} rain={false} roughAboveKph={50} calmBelowKph={40} />);
    expect(screen.getByText("Good conditions")).toBeTruthy();
  });
  it("TripSplitRow splits equally and handles nobody", () => {
    const { rerender } = render(<TripSplitRow item="Boat hire" total={72} currency="$" people={["Maya", "Ravi", "Tom", "Ana"]} />);
    expect(screen.getByText("Each pays $18.00")).toBeTruthy();
    expect(screen.getByText("4 people: Maya, Ravi, Tom, Ana")).toBeTruthy();
    rerender(<TripSplitRow item="Ice" total={10} people={[]} />);
    expect(screen.queryByText(/Each pays/)).toBeNull();
  });
  it("FishSpeciesIdRow words confidence and confirms", () => {
    const fn = vi.fn();
    const { rerender } = render(<FishSpeciesIdRow name="Brown trout" latinName="Salmo trutta" confidence={91} features={["Square tail"]} onConfirm={fn} />);
    expect(screen.getByText("High match, 91%")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Confirm species" }));
    expect(fn).toHaveBeenCalledTimes(1);
    rerender(<FishSpeciesIdRow name="x" confidence={58} />);
    expect(screen.getByText("Possible match, 58%")).toBeTruthy();
    rerender(<FishSpeciesIdRow name="x" confidence={20} />);
    expect(screen.getByText("Low match, check again, 20%")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
  });
  it("SeasonClosureNoticeRow words each status and alerts when closed", () => {
    const { rerender } = render(<SeasonClosureNoticeRow subject="River" status="open" dates="Open 1 Apr to 30 Sep" />);
    expect(screen.getByText("Open")).toBeTruthy();
    expect(screen.getByRole("status")).toBeTruthy();
    rerender(<SeasonClosureNoticeRow subject="River" status="closing-soon" daysUntil={9} dates="x" />);
    expect(screen.getByText("Closes in 9 days")).toBeTruthy();
    rerender(<SeasonClosureNoticeRow subject="River" status="closing-soon" dates="x" />);
    expect(screen.getByText("Closing soon")).toBeTruthy();
    rerender(<SeasonClosureNoticeRow subject="River" status="closed" dates="x" />);
    expect(screen.getByRole("alert")).toBeTruthy();
    expect(screen.getByText("Check the current official rules before you fish.")).toBeTruthy();
  });
});
