import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { HiveInspectionRow } from "../src/components/hive-inspection-row";
import { QueenStatusChip } from "../src/components/queen-status-chip";
import { HoneyHarvestYieldTile } from "../src/components/honey-harvest-yield-tile";
import { ColonyStrengthMeterRow } from "../src/components/colony-strength-meter-row";
import { VarroaMiteCountRow } from "../src/components/varroa-mite-count-row";
import { SwarmRiskAlertRow } from "../src/components/swarm-risk-alert-row";
import { FeedingScheduleRow } from "../src/components/feeding-schedule-row";
import { HiveForageRow } from "../src/components/hive-forage-row";
import { FrameInventoryRow } from "../src/components/frame-inventory-row";
import { HoneyJarBatchLabelRow } from "../src/components/honey-jar-batch-label-row";
import { SeasonalTaskRow } from "../src/components/seasonal-task-row";
import { FlightWindowChip } from "../src/components/flight-window-chip";

describe("apiary family", () => {
  it("HiveInspectionRow words recent, today and overdue and logs", () => {
    const fn = vi.fn();
    const { rerender } = render(<HiveInspectionRow hive="Hive 3" lastDate="Sat 7 Jun" daysSince={6} note="Solid brood" onLog={fn} />);
    expect(screen.getByText("Inspected 6 days ago")).toBeTruthy();
    expect(screen.getByText("Solid brood")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Log inspection" }));
    expect(fn).toHaveBeenCalledTimes(1);
    rerender(<HiveInspectionRow hive="Hive 3" lastDate="x" daysSince={0} />);
    expect(screen.getByText("Inspected today")).toBeTruthy();
    rerender(<HiveInspectionRow hive="Hive 3" lastDate="x" daysSince={15} />);
    expect(screen.getByText("Overdue by 1 day")).toBeTruthy();
    rerender(<HiveInspectionRow hive="Hive 3" lastDate="x" daysSince={10} overdueAfter={7} />);
    expect(screen.getByText("Overdue by 3 days")).toBeTruthy();
  });
  it("QueenStatusChip words each status and the age", () => {
    const { rerender } = render(<QueenStatusChip status="seen" ageYears={1} />);
    expect(screen.getByText("Queen seen, 1 year old")).toBeTruthy();
    for (const [s, w] of [["eggs-only", "Eggs seen, queen not seen"], ["queenless", "Queenless"], ["new-queen", "New queen, not yet laying"]] as const) {
      rerender(<QueenStatusChip status={s} />);
      expect(screen.getByText(w)).toBeTruthy();
    }
    rerender(<QueenStatusChip status="seen" ageYears={3} />);
    expect(screen.getByText("Queen seen, 3 years old")).toBeTruthy();
  });
  it("HoneyHarvestYieldTile shows the average and the year comparison", () => {
    const { rerender } = render(<HoneyHarvestYieldTile harvest="Summer" kg={86.4} hives={6} lastYearKg={83.2} />);
    expect(screen.getByText("6 hives, about 14.4 kg each")).toBeTruthy();
    expect(screen.getByText("Up 3.2 kg on last year")).toBeTruthy();
    rerender(<HoneyHarvestYieldTile harvest="Spring" kg={22} hives={1} lastYearKg={23.5} />);
    expect(screen.getByText("Down 1.5 kg on last year")).toBeTruthy();
    expect(screen.getByText("1 hive, about 22.0 kg each")).toBeTruthy();
    rerender(<HoneyHarvestYieldTile harvest="Spring" kg={22} hives={2} lastYearKg={22} />);
    expect(screen.getByText("Same as last year")).toBeTruthy();
    rerender(<HoneyHarvestYieldTile harvest="Spring" kg={22} hives={2} />);
    expect(screen.queryByRole("status")).toBeNull();
  });
  it("ColonyStrengthMeterRow words weak, fair and strong from the thresholds", () => {
    const { rerender } = render(<ColonyStrengthMeterRow hive="H1" frames={9} />);
    expect(screen.getByText("Strong, 9 frames of bees")).toBeTruthy();
    expect(screen.getByRole("meter").getAttribute("aria-valuenow")).toBe("9");
    rerender(<ColonyStrengthMeterRow hive="H1" frames={6} />);
    expect(screen.getByText("Fair, 6 frames of bees")).toBeTruthy();
    rerender(<ColonyStrengthMeterRow hive="H1" frames={1} />);
    expect(screen.getByText("Weak, 1 frame of bees")).toBeTruthy();
    rerender(<ColonyStrengthMeterRow hive="H1" frames={6} strongAt={6} />);
    expect(screen.getByText("Strong, 6 frames of bees")).toBeTruthy();
  });
  it("VarroaMiteCountRow compares to the keeper's threshold and points to local guidance", () => {
    const { rerender } = render(<VarroaMiteCountRow hive="H1" per100={1} testedOn="Mon" />);
    expect(screen.getByText("Below your threshold")).toBeTruthy();
    expect(screen.queryByText(/local beekeeping guidance/)).toBeNull();
    rerender(<VarroaMiteCountRow hive="H1" per100={4} testedOn="Mon" />);
    expect(screen.getByText("At or above your threshold")).toBeTruthy();
    expect(screen.getByText(/local beekeeping guidance/)).toBeTruthy();
    rerender(<VarroaMiteCountRow hive="H1" per100={8} testedOn="Mon" />);
    expect(screen.getByText("Well above your threshold")).toBeTruthy();
    rerender(<VarroaMiteCountRow hive="H1" per100={4} threshold={5} testedOn="Mon" />);
    expect(screen.getByText("Below your threshold")).toBeTruthy();
  });
  it("SwarmRiskAlertRow lists reasons, alerts on high and offers Add space above low", () => {
    const fn = vi.fn();
    const { rerender } = render(<SwarmRiskAlertRow hive="H1" risk="low" reasons={[]} />);
    expect(screen.getByText("Low swarm risk")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
    rerender(<SwarmRiskAlertRow hive="H1" risk="medium" reasons={["Brood box full"]} onAddSpace={fn} />);
    expect(screen.getByText("Brood box full")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Add space" }));
    expect(fn).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("alert")).toBeNull();
    rerender(<SwarmRiskAlertRow hive="H1" risk="high" reasons={["Queen cells seen"]} />);
    expect(screen.getByRole("alert")).toBeTruthy();
    expect(screen.getByText("High swarm risk, act this week")).toBeTruthy();
  });
  it("FeedingScheduleRow words due states and toggles", () => {
    const fn = vi.fn();
    const { rerender } = render(<FeedingScheduleRow hive="H2" feed="Syrup" amount="2 litres" daysUntil={-2} onFedChange={fn} />);
    expect(screen.getByText("Late by 2 days")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Mark as fed" }));
    expect(screen.getByText("Fed")).toBeTruthy();
    expect(fn).toHaveBeenCalledWith(true);
    fireEvent.click(screen.getByRole("button", { name: "Fed, undo" }));
    expect(screen.getByText("Late by 2 days")).toBeTruthy();
    rerender(<FeedingScheduleRow hive="H2" feed="Syrup" amount="2 litres" daysUntil={0} fed={false} />);
    expect(screen.getByText("Due today")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Mark as fed" }));
    expect(screen.getByText("Due today")).toBeTruthy();
    rerender(<FeedingScheduleRow hive="H2" feed="Syrup" amount="2 litres" daysUntil={3} />);
    expect(screen.getByText("In 3 days")).toBeTruthy();
  });
  it("HiveForageRow words each bloom state and counts blooming plants", () => {
    render(<HiveForageRow yard="Meadow" hives={6} range="3 km" plants={[{ name: "Clover", bloom: "blooming" }, { name: "Bramble", bloom: "soon" }, { name: "Hawthorn", bloom: "ending" }]} />);
    expect(screen.getByText("6 hives, range 3 km")).toBeTruthy();
    expect(screen.getByText("In bloom")).toBeTruthy();
    expect(screen.getByText("Not yet")).toBeTruthy();
    expect(screen.getByText("Ending")).toBeTruthy();
    expect(screen.getByText("1 of 3 in bloom now")).toBeTruthy();
  });
  it("FrameInventoryRow words enough, spare and short", () => {
    const { rerender } = render(<FrameInventoryRow item="Frames" have={48} need={60} />);
    expect(screen.getByText("Short by 12")).toBeTruthy();
    expect(screen.getByText("48 of 60")).toBeTruthy();
    rerender(<FrameInventoryRow item="Frames" have={60} need={60} />);
    expect(screen.getByText("Enough")).toBeTruthy();
    rerender(<FrameInventoryRow item="Frames" have={8} need={6} />);
    expect(screen.getByText("Enough, 2 spare")).toBeTruthy();
  });
  it("HoneyJarBatchLabelRow prints only while not printed", () => {
    const fn = vi.fn();
    const { rerender } = render(<HoneyJarBatchLabelRow batch="B-1" source="Wildflower" jars={64} grams={340} harvested="Sat 12 Jul" printed={false} onPrint={fn} />);
    expect(screen.getByText("B-1")).toBeTruthy();
    expect(screen.getByText("Wildflower, 64 jars of 340 g")).toBeTruthy();
    expect(screen.getByText("Labels not printed")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Print labels" }));
    expect(fn).toHaveBeenCalledTimes(1);
    rerender(<HoneyJarBatchLabelRow batch="B-1" source="Heather" jars={1} grams={227} harvested="x" printed />);
    expect(screen.getByText("Labels printed")).toBeTruthy();
    expect(screen.getByText("Heather, 1 jar of 227 g")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
  });
  it("SeasonalTaskRow toggles uncontrolled and follows controlled", () => {
    const fn = vi.fn();
    const { rerender } = render(<SeasonalTaskRow task="Add supers" season="spring" due="by mid May" onDoneChange={fn} />);
    expect(screen.getByText("spring, by mid May")).toBeTruthy();
    expect(screen.getByText("To do")).toBeTruthy();
    fireEvent.click(screen.getByRole("checkbox"));
    expect(screen.getByText("Done")).toBeTruthy();
    expect(fn).toHaveBeenCalledWith(true);
    rerender(<SeasonalTaskRow task="Add supers" season="winter" done={false} />);
    fireEvent.click(screen.getByRole("checkbox"));
    expect(screen.getByText("To do")).toBeTruthy();
    expect(screen.getByText("winter")).toBeTruthy();
  });
  it("FlightWindowChip words good, marginal and bees stay in from the limits", () => {
    const { rerender } = render(<FlightWindowChip tempC={21} windKph={12} rain={false} />);
    expect(screen.getByText("21 C, wind 12 km/h")).toBeTruthy();
    expect(screen.getByText("Good flying weather")).toBeTruthy();
    rerender(<FlightWindowChip tempC={10} windKph={14} rain={false} />);
    expect(screen.getByText("Marginal, few bees out")).toBeTruthy();
    rerender(<FlightWindowChip tempC={20} windKph={14} rain />);
    expect(screen.getByText("Bees stay in")).toBeTruthy();
    expect(screen.getByText("20 C, wind 14 km/h, rain")).toBeTruthy();
    rerender(<FlightWindowChip tempC={9} windKph={32} rain={false} />);
    expect(screen.getByText("Bees stay in")).toBeTruthy();
    rerender(<FlightWindowChip tempC={10} windKph={14} rain={false} minTempC={8} />);
    expect(screen.getByText("Good flying weather")).toBeTruthy();
  });
});
