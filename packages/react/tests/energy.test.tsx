import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { HourlyEnergyBars } from "../src/components/hourly-energy-bars";
import { SolarOutputTile } from "../src/components/solar-output-tile";
import { ApplianceLoadRow } from "../src/components/appliance-load-row";
import { CarbonWeekTile } from "../src/components/carbon-week-tile";
import { TariffBandStrip } from "../src/components/tariff-band-strip";
import { ChargeScheduleRow } from "../src/components/charge-schedule-row";
import { HomeBatteryTile } from "../src/components/home-battery-tile";
import { BillRangeTile } from "../src/components/bill-range-tile";
import { EnergyTipCard } from "../src/components/energy-tip-card";
import { BinDayRow } from "../src/components/bin-day-row";
import { WaterUseRow } from "../src/components/water-use-row";
import { EcoGoalStairs } from "../src/components/eco-goal-stairs";

describe("energy family", () => {
  it("HourlyEnergyBars totals, names the biggest hour and compares with a typical day", () => {
    render(<HourlyEnergyBars hours={[0.2, 0.2, 0.3, 0.2, 0.4, 0.8, 1.2, 0.9, 0.5, 0.4, 0.4, 0.4]} typicalDay={8} />);
    expect(screen.getByText("5.9")).toBeTruthy();
    expect(screen.getByText(/Biggest hour 06:00 at 1.2 kWh\./)).toBeTruthy();
    expect(screen.getByText(/more than a typical day so far/)).toBeTruthy();
  });
  it("SolarOutputTile words the state and the export", () => {
    const { rerender } = render(<SolarOutputTile kw={3} peakKw={5} todayKwh={12.4} useKw={1} />);
    expect(screen.getByText("Producing")).toBeTruthy();
    expect(screen.getByText("Exporting 2.0 kW to the grid.")).toBeTruthy();
    rerender(<SolarOutputTile kw={0} peakKw={5} useKw={0.6} />);
    expect(screen.getByText("Idle")).toBeTruthy();
    expect(screen.getByText("Importing 0.6 kW from the grid.")).toBeTruthy();
  });
  it("ApplianceLoadRow shows share and flags standby drain", () => {
    render(<ul><ApplianceLoadRow name="Fridge" kwh={2} totalKwh={10} state="standby" watts={40} /></ul>);
    expect(screen.getByText("20% of home use")).toBeTruthy();
    expect(screen.getByText("Draining 40 W")).toBeTruthy();
  });
  it("CarbonWeekTile totals and compares with last week", () => {
    render(<CarbonWeekTile lastWeekKg={20} days={[{ label: "Mon", kg: 3 }, { label: "Tue", kg: 5 }, { label: "Wed", kg: 2 }]} />);
    expect(screen.getByText("10.0")).toBeTruthy();
    expect(screen.getByText(/50% less than last week/)).toBeTruthy();
    expect(screen.getByLabelText("Tue: 5.0 kg")).toBeTruthy();
  });
  it("TariffBandStrip says the band now and when it changes", () => {
    const bands = Array.from({ length: 24 }, (_, h) => (h < 6 ? "off" : h >= 17 && h < 21 ? "peak" : "standard")) as ("off" | "standard" | "peak")[];
    render(<TariffBandStrip bands={bands} now={15} prices={{ peak: "Rs 9" }} />);
    expect(screen.getByText("Now standard. Changes to peak at 17:00.")).toBeTruthy();
    expect(screen.getByLabelText("18:00: Peak")).toBeTruthy();
  });
  it("ChargeScheduleRow switches on and off", () => {
    const ch = vi.fn();
    render(<ChargeScheduleRow vehicle="Tata Nexon" window="23:00 to 06:00" percent={40} target={80} state="scheduled" onEnabledChange={ch} />);
    expect(screen.getByText("Scheduled")).toBeTruthy();
    fireEvent.click(screen.getByRole("switch", { name: "Schedule for Tata Nexon" }));
    expect(ch).toHaveBeenCalledWith(false);
    expect(screen.getByText("Paused")).toBeTruthy();
  });
  it("HomeBatteryTile words the flow, backup and low charge", () => {
    const { rerender } = render(<HomeBatteryTile percent={60} capacityKwh={10} flow="discharging" kw={1.2} homeKw={1.5} />);
    expect(screen.getByText(/Discharging 1\.2 kW/)).toBeTruthy();
    expect(screen.getByText("About 4.0 hours of backup at 1.5 kW.")).toBeTruthy();
    rerender(<HomeBatteryTile percent={10} capacityKwh={10} flow="idle" />);
    expect(screen.getByText("Low charge.")).toBeTruthy();
  });
  it("BillRangeTile gives a verdict against the budget", () => {
    const { rerender } = render(<BillRangeTile low={80} high={110} budget={100} />);
    expect(screen.getByText("Could land either side of budget.")).toBeTruthy();
    rerender(<BillRangeTile low={80} high={95} budget={100} />);
    expect(screen.getByText("Likely under budget.")).toBeTruthy();
    rerender(<BillRangeTile low={120} high={150} budget={100} />);
    expect(screen.getByText("Likely over budget.")).toBeTruthy();
  });
  it("EnergyTipCard shows the saving and effort and fires buttons", () => {
    const done = vi.fn(), dis = vi.fn();
    render(<EnergyTipCard title="Wash at 30 C" saves="Rs 180" effort="easy" onDone={done} onDismiss={dis} />);
    expect(screen.getByText("Save Rs 180/mo")).toBeTruthy();
    expect(screen.getByText("Easy")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Done" }));
    fireEvent.click(screen.getByRole("button", { name: "Dismiss" }));
    expect(done).toHaveBeenCalled(); expect(dis).toHaveBeenCalled();
  });
  it("BinDayRow words urgency and toggles put out", () => {
    const ch = vi.fn();
    render(<ul><BinDayRow bin="Recycling" day="Thu 5 Dec" daysAway={1} onPutOutChange={ch} /></ul>);
    expect(screen.getByText("Tomorrow")).toBeTruthy();
    expect(screen.getByText("Put out tonight")).toBeTruthy();
    fireEvent.click(screen.getByRole("checkbox"));
    expect(ch).toHaveBeenCalledWith(true);
    expect(screen.getByText("Put out")).toBeTruthy();
  });
  it("WaterUseRow compares with typical and flags a leak", () => {
    render(<WaterUseRow litres={180} typical={150} overnight={12} />);
    expect(screen.getByText(/20% above typical/)).toBeTruthy();
    expect(screen.getByText(/Possible leak: 12 L ran overnight\./)).toBeTruthy();
  });
  it("EcoGoalStairs counts steps and says Goal reached", () => {
    const { rerender } = render(<EcoGoalStairs goal="Cut home carbon" reached={2} steps={5} next="Switch to LED" />);
    expect(screen.getByLabelText("2 of 5 steps reached")).toBeTruthy();
    expect(screen.getByText("Switch to LED")).toBeTruthy();
    rerender(<EcoGoalStairs goal="Cut home carbon" reached={5} steps={5} />);
    expect(screen.getByText("Goal reached.")).toBeTruthy();
  });
});
