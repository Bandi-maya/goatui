import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { KayakFleetAvailabilityRow } from "../src/components/kayak-fleet-availability-row";
import { PaddleTourSlotRow } from "../src/components/paddle-tour-slot-row";
import { LifejacketFitRow } from "../src/components/lifejacket-fit-row";
import { RiverLevelNoteRow } from "../src/components/river-level-note-row";
import { GuideRatioChip } from "../src/components/guide-ratio-chip";
import { ShuttlePickupRow } from "../src/components/shuttle-pickup-row";
import { DryBagRentalRow } from "../src/components/dry-bag-rental-row";
import { GroupWaiverStatusRow } from "../src/components/group-waiver-status-row";
import { TideLaunchWindowRow } from "../src/components/tide-launch-window-row";
import { TourDifficultyChip } from "../src/components/tour-difficulty-chip";
import { ReturnCountdownTile } from "../src/components/return-countdown-tile";
import { DamageCheckReturnRow } from "../src/components/damage-check-return-row";

describe("kayak family", () => {
  it("KayakFleetAvailabilityRow words plenty, low and none", () => {
    const { rerender } = render(<KayakFleetAvailabilityRow boat="Single" available={5} total={8} />);
    expect(screen.getByText("5 of 8 available")).toBeTruthy();
    rerender(<KayakFleetAvailabilityRow boat="Single" available={2} total={8} />);
    expect(screen.getByText("Only 2 left")).toBeTruthy();
    rerender(<KayakFleetAvailabilityRow boat="Single" available={0} total={8} />);
    expect(screen.getByText("None available")).toBeTruthy();
    rerender(<KayakFleetAvailabilityRow boat="Single" available={3} total={8} lowAt={3} />);
    expect(screen.getByText("Only 3 left")).toBeTruthy();
  });
  it("PaddleTourSlotRow words spots and chooses", () => {
    const fn = vi.fn();
    const { rerender } = render(<PaddleTourSlotRow tour="Estuary" departs="06:30" duration="2 h" spotsLeft={6} onChoose={fn} />);
    expect(screen.getByText("Departs 06:30, 2 h")).toBeTruthy();
    expect(screen.getByText("6 spots left")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Choose slot" }));
    expect(fn).toHaveBeenCalledTimes(1);
    rerender(<PaddleTourSlotRow tour="Estuary" departs="a" duration="b" spotsLeft={1} onChoose={fn} />);
    expect(screen.getByText("Only 1 spot left")).toBeTruthy();
    rerender(<PaddleTourSlotRow tour="Estuary" departs="a" duration="b" spotsLeft={0} onChoose={fn} />);
    expect(screen.getByText("Full")).toBeTruthy();
    expect((screen.getByRole("button", { name: "Choose slot" }) as HTMLButtonElement).disabled).toBe(true);
  });
  it("LifejacketFitRow toggles fitted and reports", () => {
    const fn = vi.fn();
    render(<LifejacketFitRow guest="Maya" chestCm={92} size="M" onFittedChange={fn} />);
    expect(screen.getByText("Size M, chest 92 cm")).toBeTruthy();
    expect(screen.getByText("Not fitted yet")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Mark as fitted" }));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByText("Fitted, size M")).toBeTruthy();
  });
  it("LifejacketFitRow stays controlled", () => {
    render(<LifejacketFitRow guest="Maya" size="M" fitted={false} />);
    fireEvent.click(screen.getByRole("button"));
    expect(screen.getByText("Not fitted yet")).toBeTruthy();
  });
  it("RiverLevelNoteRow words the band, gauge and note", () => {
    const { rerender } = render(<RiverLevelNoteRow river="Alder" level="normal" gaugeM={0.82} flow={14} trend="steady" note="From operator" />);
    expect(screen.getByText("Normal level")).toBeTruthy();
    expect(screen.getByText("Gauge 0.82 m, flow 14 m3/s, steady")).toBeTruthy();
    expect(screen.getByText("From operator")).toBeTruthy();
    rerender(<RiverLevelNoteRow river="Alder" level="high" gaugeM={1.4} trend="rising" />);
    expect(screen.getByText("High level")).toBeTruthy();
    expect(screen.getByText("Gauge 1.4 m, rising")).toBeTruthy();
    rerender(<RiverLevelNoteRow river="Alder" level="low" gaugeM={0.2} trend="falling" />);
    expect(screen.getByText("Low level")).toBeTruthy();
  });
  it("GuideRatioChip words the ratio against the plan", () => {
    const { rerender } = render(<GuideRatioChip guides={1} guests={6} maxPerGuide={8} />);
    expect(screen.getByText("1 guide to 6 guests")).toBeTruthy();
    expect(screen.getByText("Within plan")).toBeTruthy();
    rerender(<GuideRatioChip guides={2} guests={18} maxPerGuide={8} />);
    expect(screen.getByText("Over plan by 2 guests")).toBeTruthy();
    rerender(<GuideRatioChip guides={1} guests={9} maxPerGuide={8} />);
    expect(screen.getByText("Over plan by 1 guest")).toBeTruthy();
    rerender(<GuideRatioChip guides={0} guests={4} maxPerGuide={8} />);
    expect(screen.getByText("No guide assigned")).toBeTruthy();
  });
  it("ShuttlePickupRow words on time and late", () => {
    const { rerender } = render(<ShuttlePickupRow stop="Mill Bridge" time="08:15" bus="Bus 2" guests={9} />);
    expect(screen.getByText("08:15, Bus 2, 9 guests")).toBeTruthy();
    expect(screen.getByText("On time")).toBeTruthy();
    rerender(<ShuttlePickupRow stop="Mill Bridge" time="08:15" bus="Bus 2" guests={1} lateMin={8} />);
    expect(screen.getByText("Late by 8 min")).toBeTruthy();
    expect(screen.getByText("08:15, Bus 2, 1 guest")).toBeTruthy();
  });
  it("DryBagRentalRow steps within 0 and stock and reports", () => {
    const fn = vi.fn();
    render(<DryBagRentalRow litres={10} price={5} currency="$" stock={2} onQuantityChange={fn} />);
    expect(screen.getByText("None selected")).toBeTruthy();
    expect((screen.getByRole("button", { name: "Remove one" }) as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "Add one" }));
    expect(fn).toHaveBeenLastCalledWith(1);
    expect(screen.getByText("1 bag, $5.00")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Add one" }));
    expect(screen.getByText("2 bags, $10.00")).toBeTruthy();
    expect((screen.getByRole("button", { name: "Add one" }) as HTMLButtonElement).disabled).toBe(true);
  });
  it("DryBagRentalRow stays controlled", () => {
    render(<DryBagRentalRow litres={20} price={7.5} stock={4} quantity={1} />);
    fireEvent.click(screen.getByRole("button", { name: "Add one" }));
    expect(screen.getByText("1 bag, 7.50")).toBeTruthy();
  });
  it("GroupWaiverStatusRow words all, some and none and lists pending", () => {
    const { rerender } = render(<GroupWaiverStatusRow group="Okafor" signed={8} total={8} />);
    expect(screen.getByText("All 8 signed")).toBeTruthy();
    rerender(<GroupWaiverStatusRow group="Birch" signed={5} total={8} pending={["Lena", "Raj"]} />);
    expect(screen.getByText("5 of 8 signed")).toBeTruthy();
    expect(screen.getByText("Still to sign: Lena, Raj")).toBeTruthy();
    rerender(<GroupWaiverStatusRow group="Walk-ins" signed={0} total={3} />);
    expect(screen.getByText("None signed")).toBeTruthy();
  });
  it("TideLaunchWindowRow words each window state", () => {
    const { rerender } = render(<TideLaunchWindowRow launch="Slip" start="06:10" end="09:40" heightM={3.2} state="open" />);
    expect(screen.getByText("06:10 to 09:40, tide 3.2 m")).toBeTruthy();
    expect(screen.getByText("Launch window open")).toBeTruthy();
    rerender(<TideLaunchWindowRow launch="Slip" start="a" end="b" heightM={2} state="closing" />);
    expect(screen.getByText("Window closing soon")).toBeTruthy();
    rerender(<TideLaunchWindowRow launch="Slip" start="a" end="b" heightM={1} state="closed" />);
    expect(screen.getByText("Window closed")).toBeTruthy();
  });
  it("TourDifficultyChip words the level and clamps", () => {
    const { rerender } = render(<TourDifficultyChip level={2} distanceKm={9} />);
    expect(screen.getByText("Level 2 of 4")).toBeTruthy();
    expect(screen.getByText("9 km")).toBeTruthy();
    rerender(<TourDifficultyChip level={9} />);
    expect(screen.getByText("Level 4 of 4")).toBeTruthy();
    rerender(<TourDifficultyChip level={0} max={5} />);
    expect(screen.getByText("Level 1 of 5")).toBeTruthy();
  });
  it("ReturnCountdownTile words left, now and late", () => {
    const { rerender } = render(<ReturnCountdownTile dueBack="16:30" minutesLeft={42} />);
    expect(screen.getByText("Due back by 16:30")).toBeTruthy();
    expect(screen.getByText("42 min left")).toBeTruthy();
    rerender(<ReturnCountdownTile dueBack="16:30" minutesLeft={0} />);
    expect(screen.getByText("Due now")).toBeTruthy();
    rerender(<ReturnCountdownTile dueBack="16:30" minutesLeft={-12} label="Boats due back" />);
    expect(screen.getByText("Late by 12 min")).toBeTruthy();
    expect(screen.getByText("Boats due back by 16:30")).toBeTruthy();
  });
  it("DamageCheckReturnRow words each result and adds a note", () => {
    const fn = vi.fn();
    const { rerender } = render(<DamageCheckReturnRow item="Kayak 4" state="none" onAddNote={fn} />);
    expect(screen.getByText("No damage noted")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Add note" }));
    expect(fn).toHaveBeenCalledTimes(1);
    rerender(<DamageCheckReturnRow item="Paddle" state="minor" note="Scratch" />);
    expect(screen.getByText("Minor damage noted")).toBeTruthy();
    expect(screen.getByText("Scratch")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
    rerender(<DamageCheckReturnRow item="Kayak 9" state="review" />);
    expect(screen.getByText("Needs staff review")).toBeTruthy();
  });
});
