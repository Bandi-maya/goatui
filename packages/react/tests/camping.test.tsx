import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { CampsiteBookingRow } from "../src/components/campsite-booking-row";
import { PackingItemRow } from "../src/components/packing-item-row";
import { FuelStopDistanceTile } from "../src/components/fuel-stop-distance-tile";
import { CampfireBanNoticeRow } from "../src/components/campfire-ban-notice-row";
import { TentPitchChip } from "../src/components/tent-pitch-chip";
import { TrailheadParkingRow } from "../src/components/trailhead-parking-row";
import { RouteLegDriveRow } from "../src/components/route-leg-drive-row";
import { CampMealPlanRow } from "../src/components/camp-meal-plan-row";
import { GearWeightTotalTile } from "../src/components/gear-weight-total-tile";
import { ParkEntryPassRow } from "../src/components/park-entry-pass-row";
import { SunsetTimeTile } from "../src/components/sunset-time-tile";
import { WaterRefillPointRow } from "../src/components/water-refill-point-row";

describe("camping family", () => {
  it("CampsiteBookingRow words each state and confirms only while held", () => {
    const onConfirm = vi.fn();
    const { rerender } = render(<CampsiteBookingRow site="Pine" dates="12 to 15 Jun" nights={3} price={96} state="held" onConfirm={onConfirm} />);
    expect(screen.getByText("Held, not paid yet")).toBeTruthy();
    expect(screen.getByText("12 to 15 Jun, 3 nights, $96")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Confirm booking" }));
    expect(onConfirm).toHaveBeenCalledTimes(1);
    for (const [s, w] of [["confirmed", "Confirmed"], ["waitlist", "On the waitlist"], ["cancelled", "Cancelled"]] as const) {
      rerender(<CampsiteBookingRow site="Pine" dates="d" nights={1} price={1} state={s} />);
      expect(screen.getByText(w)).toBeTruthy();
      expect(screen.queryByRole("button")).toBeNull();
    }
    expect(screen.getByText("d, 1 night, $1")).toBeTruthy();
  });
  it("PackingItemRow toggles uncontrolled and follows controlled", () => {
    const fn = vi.fn();
    const { rerender } = render(<PackingItemRow label="Tent" quantity={2} group="Shelter" onPackedChange={fn} />);
    expect(screen.getByText("Tent x2")).toBeTruthy();
    fireEvent.click(screen.getByRole("checkbox"));
    expect(screen.getByText("Packed")).toBeTruthy();
    expect(fn).toHaveBeenCalledWith(true);
    rerender(<PackingItemRow label="Tent" packed={false} />);
    expect(screen.getByText("Still to pack")).toBeTruthy();
    fireEvent.click(screen.getByRole("checkbox"));
    expect(screen.getByText("Still to pack")).toBeTruthy();
  });
  it("FuelStopDistanceTile words plenty, tight and out of reach", () => {
    const { rerender } = render(<FuelStopDistanceTile stop="A" distanceKm={60} rangeKm={310} />);
    expect(screen.getByText("Plenty of range")).toBeTruthy();
    rerender(<FuelStopDistanceTile stop="A" distanceKm={150} rangeKm={170} />);
    expect(screen.getByText("Tight, fuel up here if you can")).toBeTruthy();
    rerender(<FuelStopDistanceTile stop="A" distanceKm={210} rangeKm={160} />);
    expect(screen.getByText("Out of reach, plan another stop")).toBeTruthy();
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("100");
  });
  it("CampfireBanNoticeRow words each level and the stove line", () => {
    const { rerender } = render(<CampfireBanNoticeRow area="A" level="allowed" />);
    expect(screen.getByText("Campfires allowed")).toBeTruthy();
    expect(screen.getByText("Gas stoves are allowed")).toBeTruthy();
    rerender(<CampfireBanNoticeRow area="A" level="restricted" until="until 30 Sep" />);
    expect(screen.getByText("Campfires restricted, until 30 Sep")).toBeTruthy();
    rerender(<CampfireBanNoticeRow area="A" level="banned" stovesAllowed={false} />);
    expect(screen.getByText("Campfire ban in force")).toBeTruthy();
    expect(screen.getByText("Gas stoves are not allowed")).toBeTruthy();
  });
  it("TentPitchChip shows number, size and extras", () => {
    const { rerender } = render(<TentPitchChip pitch="A12" size="large" power shade />);
    expect(screen.getByText("A12")).toBeTruthy();
    expect(screen.getByText("large, power, shade")).toBeTruthy();
    rerender(<TentPitchChip pitch="C21" size="small" />);
    expect(screen.getByText("small")).toBeTruthy();
  });
  it("TrailheadParkingRow words full, low and plenty", () => {
    const { rerender } = render(<TrailheadParkingRow lot="L" spacesLeft={38} capacity={60} fee="$8" advice="Arrive early" />);
    expect(screen.getByText("38 spaces left of 60")).toBeTruthy();
    expect(screen.getByText("Arrive early")).toBeTruthy();
    rerender(<TrailheadParkingRow lot="L" spacesLeft={1} capacity={40} fee="$8" />);
    expect(screen.getByText("Only 1 space left of 40")).toBeTruthy();
    rerender(<TrailheadParkingRow lot="L" spacesLeft={0} capacity={25} fee="Free" />);
    expect(screen.getByText("Lot full of 25")).toBeTruthy();
  });
  it("RouteLegDriveRow formats time and flags a long drive", () => {
    const { rerender } = render(<RouteLegDriveRow leg={1} from="A" to="B" km={180} minutes={135} />);
    expect(screen.getByText("2 h 15 min")).toBeTruthy();
    expect(screen.queryByText("Long drive, plan a break")).toBeNull();
    rerender(<RouteLegDriveRow leg={2} from="A" to="B" km={330} minutes={265} />);
    expect(screen.getByText("4 h 25 min")).toBeTruthy();
    expect(screen.getByText("Long drive, plan a break")).toBeTruthy();
    rerender(<RouteLegDriveRow leg={3} from="A" to="B" km={30} minutes={40} />);
    expect(screen.getByText("40 min")).toBeTruthy();
  });
  it("CampMealPlanRow warns when a fire dish meets a fire ban", () => {
    const { rerender } = render(<CampMealPlanRow slot="Sat dinner" dish="Potatoes" method="fire" cook="Priya" firesAllowed={false} />);
    expect(screen.getByText("Over the fire")).toBeTruthy();
    expect(screen.getByText("Fires are not allowed, use the stove")).toBeTruthy();
    rerender(<CampMealPlanRow slot="Sat dinner" dish="Potatoes" method="fire" cook="Priya" />);
    expect(screen.queryByText("Fires are not allowed, use the stove")).toBeNull();
    rerender(<CampMealPlanRow slot="x" dish="Wraps" method="no-cook" cook="All" />);
    expect(screen.getByText("No cooking")).toBeTruthy();
    expect(screen.getByText("Cook: All")).toBeTruthy();
  });
  it("GearWeightTotalTile totals and words under, close and over", () => {
    const items = [{ label: "Tent", grams: 2400 }, { label: "Food", grams: 3200 }];
    const { rerender } = render(<GearWeightTotalTile items={items} limitGrams={14000} />);
    expect(screen.getByText("5.6 kg")).toBeTruthy();
    expect(screen.getByText("Under the limit by 8.4 kg")).toBeTruthy();
    expect(screen.getByText("Heaviest: Food, 3.2 kg")).toBeTruthy();
    rerender(<GearWeightTotalTile items={items} limitGrams={6000} />);
    expect(screen.getByText("Close to the limit")).toBeTruthy();
    rerender(<GearWeightTotalTile items={items} limitGrams={5000} />);
    expect(screen.getByText("Over the limit by 0.6 kg")).toBeTruthy();
  });
  it("ParkEntryPassRow words valid, expiring and expired and shows the pass", () => {
    const onShow = vi.fn();
    const { rerender } = render(<ParkEntryPassRow park="P" passType="Day" validUntil="15 Jun" daysLeft={4} onShow={onShow} />);
    expect(screen.getByText("Valid until 15 Jun")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Show pass" }));
    expect(onShow).toHaveBeenCalledTimes(1);
    rerender(<ParkEntryPassRow park="P" passType="Day" validUntil="x" daysLeft={1} />);
    expect(screen.getByText("Expires in 1 day")).toBeTruthy();
    rerender(<ParkEntryPassRow park="P" passType="Day" validUntil="x" daysLeft={0} />);
    expect(screen.getByText("Expired")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
  });
  it("SunsetTimeTile words hours, minutes and set", () => {
    const { rerender } = render(<SunsetTimeTile sunset="8:42 pm" minutesUntil={130} pitchBy="7:45 pm" />);
    expect(screen.getByText("Sunset in 2 h 10 min")).toBeTruthy();
    expect(screen.getByText("Set up camp by 7:45 pm")).toBeTruthy();
    rerender(<SunsetTimeTile sunset="8:42 pm" minutesUntil={25} pitchBy="7:45 pm" />);
    expect(screen.getByText("Sunset in 25 min")).toBeTruthy();
    rerender(<SunsetTimeTile sunset="8:42 pm" minutesUntil={0} pitchBy="7:45 pm" />);
    expect(screen.getByText("Sun has set")).toBeTruthy();
  });
  it("WaterRefillPointRow words each quality", () => {
    const { rerender } = render(<WaterRefillPointRow name="Tap" kind="Tap" distanceKm={0.2} quality="drinkable" />);
    expect(screen.getByText("Safe to drink")).toBeTruthy();
    expect(screen.getByText("Tap, 0.2 km from camp")).toBeTruthy();
    rerender(<WaterRefillPointRow name="Spring" kind="Spring" distanceKm={1} quality="treat" />);
    expect(screen.getByText("Treat before drinking")).toBeTruthy();
    rerender(<WaterRefillPointRow name="Creek" kind="Stream" distanceKm={1} quality="not-drinkable" />);
    expect(screen.getByText("Not for drinking")).toBeTruthy();
  });
});
