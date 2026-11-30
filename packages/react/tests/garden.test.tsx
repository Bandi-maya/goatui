import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { PlantCareRow } from "../src/components/plant-care-row";
import { ThirstCountdownTile } from "../src/components/thirst-countdown-tile";
import { SunExposureMeter } from "../src/components/sun-exposure-meter";
import { SoilMoistureRow } from "../src/components/soil-moisture-row";
import { PlantDiagnosisCard } from "../src/components/plant-diagnosis-card";
import { HeightLogStrip } from "../src/components/height-log-strip";
import { SowingMonthStrip } from "../src/components/sowing-month-strip";
import { FeedLogRow } from "../src/components/feed-log-row";
import { PestAlertBanner } from "../src/components/pest-alert-banner";
import { BedLayoutTile } from "../src/components/bed-layout-tile";
import { HarvestTrackerRow } from "../src/components/harvest-tracker-row";
import { PlantIdResultCard } from "../src/components/plant-id-result-card";

describe("garden family", () => {
  it("PlantCareRow sorts by urgency, words the due date and logs done", () => {
    const done = vi.fn();
    render(<PlantCareRow plant="Monstera" onDone={done} tasks={[{ id: "m", label: "Mist", dueIn: 2 }, { id: "w", label: "Water", dueIn: -1 }]} />);
    expect(screen.getByText("1 day overdue")).toBeTruthy();
    expect(screen.getByText("In 2 days")).toBeTruthy();
    expect(screen.getAllByRole("listitem")[0].textContent).toContain("Water");
    fireEvent.click(screen.getByRole("button", { name: "Mark Water done for Monstera" }));
    expect(done).toHaveBeenCalledWith("w");
  });
  it("ThirstCountdownTile counts down, then says Thirsty now", () => {
    const water = vi.fn();
    const { rerender } = render(<ThirstCountdownTile plant="Fern" daysLeft={3} interval={7} onWater={water} />);
    expect(screen.getByLabelText("3 of 7 days left")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Water early" })).toBeTruthy();
    rerender(<ThirstCountdownTile plant="Fern" daysLeft={0} interval={7} onWater={water} />);
    expect(screen.getByText("Thirsty now")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Water now" }));
    expect(water).toHaveBeenCalled();
  });
  it("SunExposureMeter names the level and gives a verdict", () => {
    render(<SunExposureMeter level={2} needs={4} />);
    expect(screen.getByText("Part shade")).toBeTruthy();
    expect(screen.getByText("Too dark. It wants full sun.")).toBeTruthy();
  });
  it("SoilMoistureRow words the state against the ideal band", () => {
    const { rerender } = render(<SoilMoistureRow plant="Basil" percent={20} />);
    expect(screen.getByText(/Too dry/)).toBeTruthy();
    rerender(<SoilMoistureRow plant="Basil" percent={50} />);
    expect(screen.getByText(/In range/)).toBeTruthy();
    rerender(<SoilMoistureRow plant="Basil" percent={85} />);
    expect(screen.getByText(/Too wet/)).toBeTruthy();
  });
  it("PlantDiagnosisCard opens the top cause and switches", () => {
    const sel = vi.fn();
    render(<PlantDiagnosisCard plant="Pothos" symptom="Yellow lower leaves" onSelect={sel} causes={[{ id: "a", cause: "Light", likelihood: 20, fix: "Move closer to the window." }, { id: "b", cause: "Overwatering", likelihood: 70, fix: "Let the soil dry out." }]} />);
    expect(screen.getByText("Let the soil dry out.")).toBeTruthy();
    expect(screen.getByText(/Likely 70%/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /Light/ }));
    expect(screen.getByText("Move closer to the window.")).toBeTruthy();
    expect(sel).toHaveBeenCalledWith("a");
  });
  it("HeightLogStrip states total gain and the last gain", () => {
    render(<HeightLogStrip plant="Tomato" entries={[{ label: "May", cm: 10 }, { label: "Jun", cm: 25 }, { label: "Jul", cm: 48 }]} />);
    expect(screen.getByText("Up 38 cm in total, +23 cm since Jun.")).toBeTruthy();
    expect(screen.getByLabelText("Jul: 48 cm")).toBeTruthy();
  });
  it("SowingMonthStrip marks stages and says what to do now", () => {
    render(<SowingMonthStrip crop="Peas" sow={[3, 4]} plant={[5]} harvest={[7, 8]} now={4} />);
    expect(screen.getByLabelText("April: sow")).toBeTruthy();
    expect(screen.getByLabelText("July: harvest")).toBeTruthy();
    expect(screen.getByText(/April: time to sow\./)).toBeTruthy();
  });
  it("FeedLogRow shows the N-P-K numbers and when the next feed is due", () => {
    render(<ul><FeedLogRow date="3 Mar" product="Tomato feed" npk="4-3-8" nextIn={0} /></ul>);
    expect(screen.getByLabelText("Nitrogen 4, phosphorus 3, potassium 8")).toBeTruthy();
    expect(screen.getByText("Next feed is due.")).toBeTruthy();
  });
  it("PestAlertBanner uses alert for Act now and fires its buttons", () => {
    const treat = vi.fn(), dis = vi.fn();
    render(<PestAlertBanner pest="Aphids" severity="act" plants={["Rose", "Basil"]} advice="Spray with soapy water." onTreat={treat} onDismiss={dis} />);
    expect(screen.getByRole("alert")).toBeTruthy();
    expect(screen.getByText("ACT NOW")).toBeTruthy();
    expect(screen.getByText("Seen on Rose, Basil.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Treat" }));
    fireEvent.click(screen.getByRole("button", { name: "Dismiss" }));
    expect(treat).toHaveBeenCalled(); expect(dis).toHaveBeenCalled();
  });
  it("BedLayoutTile counts planted and free cells and selects", () => {
    const sel = vi.fn();
    render(<BedLayoutTile name="Bed A" columns={2} onCellSelect={sel} cells={[{ id: "1", plant: "Kale" }, { id: "2" }, { id: "3", plant: "Leek" }, { id: "4" }]} />);
    expect(screen.getByText("2 planted, 2 free.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Free cell 2" }));
    expect(sel).toHaveBeenCalledWith("2");
  });
  it("HarvestTrackerRow shows progress, Ready to pick and logs", () => {
    const log = vi.fn();
    render(<HarvestTrackerRow crop="Courgette" picked={3} expected={12} ready lastPick="Tuesday" onLog={log} />);
    expect(screen.getByText("Ready to pick")).toBeTruthy();
    expect(screen.getByLabelText("25 percent of the season target")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Log pick" }));
    expect(log).toHaveBeenCalled();
  });
  it("PlantIdResultCard shows the best match, swaps to another and saves", () => {
    const save = vi.fn();
    render(<PlantIdResultCard onSave={save} matches={[{ id: "b", name: "Peace lily", latin: "Spathiphyllum", confidence: 41 }, { id: "a", name: "Monstera", latin: "Monstera deliciosa", confidence: 88 }]} />);
    expect(screen.getByText("Strong match, 88%")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /Peace lily/ }));
    expect(screen.getByText("Weak match, 41%")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Save to garden" }));
    expect(save).toHaveBeenCalledWith("b");
  });
});
