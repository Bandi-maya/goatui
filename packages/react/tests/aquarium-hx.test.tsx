import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { WaterParameterRow, WaterChangeCountdownTile, StockingLevelBarRow, FilterMaintenanceRow, TankTemperatureChip, PlantTrimNoteRow, QuarantineDayTile, EquipmentLifeRow, AlgaeLevelPickerRow, TankVolumeTile, TankInhabitantRow, SpeciesCompatibilityRow } from "../src";

describe("WaterParameterRow", () => {
  it("says In range, Too low or Too high", () => {
    const { rerender } = render(<WaterParameterRow name="Ammonia" value={0} unit="ppm" min={0} max={0.25} />);
    expect(screen.getByText("In range")).toBeInTheDocument();
    expect(screen.getByText("Safe 0 to 0.25 ppm")).toBeInTheDocument();
    rerender(<WaterParameterRow name="pH" value={8.4} min={6.5} max={7.8} />);
    expect(screen.getByText("Too high")).toBeInTheDocument();
    rerender(<WaterParameterRow name="pH" value={6} min={6.5} max={7.8} />);
    expect(screen.getByText("Too low")).toBeInTheDocument();
  });
});
describe("WaterChangeCountdownTile", () => {
  it("writes the timing", () => {
    const { rerender } = render(<WaterChangeCountdownTile daysLeft={3} percent={25} />);
    expect(screen.getByText("In 3 days")).toBeInTheDocument();
    expect(screen.getByText("Change 25% of the water")).toBeInTheDocument();
    rerender(<WaterChangeCountdownTile daysLeft={1} />);
    expect(screen.getByText("In 1 day")).toBeInTheDocument();
    rerender(<WaterChangeCountdownTile daysLeft={0} />);
    expect(screen.getByText("Due today")).toBeInTheDocument();
    rerender(<WaterChangeCountdownTile daysLeft={-2} />);
    expect(screen.getByText("Overdue by 2 days")).toBeInTheDocument();
  });
});
describe("StockingLevelBarRow", () => {
  it("says room, nearly full or overstocked", () => {
    const { rerender } = render(<StockingLevelBarRow used={40} capacity={100} unit="cm" />);
    expect(screen.getByText("Room to add")).toBeInTheDocument();
    expect(screen.getByText("40 of 100 cm (40%)")).toBeInTheDocument();
    rerender(<StockingLevelBarRow used={90} capacity={100} />);
    expect(screen.getByText("Nearly full")).toBeInTheDocument();
    rerender(<StockingLevelBarRow used={120} capacity={100} />);
    expect(screen.getByText("Overstocked")).toBeInTheDocument();
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "100");
  });
});
describe("FilterMaintenanceRow", () => {
  it("writes state and marks cleaned", () => {
    const f = vi.fn();
    const { rerender } = render(<FilterMaintenanceRow part="Sponge" state="due" lastDone="Mar 2" onDone={f} />);
    expect(screen.getByText("Due")).toBeInTheDocument();
    expect(screen.getByText("Last cleaned Mar 2")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Mark Sponge cleaned" }));
    expect(f).toHaveBeenCalled();
    rerender(<FilterMaintenanceRow part="Sponge" state="ok" onDone={f} />);
    expect(screen.getByText("Clean")).toBeInTheDocument();
    expect(screen.queryByRole("button")).toBeNull();
    rerender(<FilterMaintenanceRow part="Sponge" state="overdue" />);
    expect(screen.getByText("Overdue")).toBeInTheDocument();
  });
});
describe("TankTemperatureChip", () => {
  it("says Cool, Good or Warm", () => {
    const { rerender } = render(<TankTemperatureChip temp={25} min={24} max={27} />);
    expect(screen.getByText("Good")).toBeInTheDocument();
    expect(screen.getByText(/25/)).toBeInTheDocument();
    rerender(<TankTemperatureChip temp={22} min={24} max={27} />);
    expect(screen.getByText("Cool")).toBeInTheDocument();
    rerender(<TankTemperatureChip temp={29} min={24} max={27} />);
    expect(screen.getByText("Warm")).toBeInTheDocument();
  });
});
describe("PlantTrimNoteRow", () => {
  it("says Trim due or Trimmed", () => {
    const { rerender } = render(<PlantTrimNoteRow plant="Java fern" note="Cut old leaves" due lastTrim="Feb 20" />);
    expect(screen.getByText("Trim due")).toBeInTheDocument();
    expect(screen.getByText("Cut old leaves \u00b7 last trim Feb 20")).toBeInTheDocument();
    rerender(<PlantTrimNoteRow plant="Java fern" note="Cut old leaves" due={false} />);
    expect(screen.getByText("Trimmed")).toBeInTheDocument();
  });
});
describe("QuarantineDayTile", () => {
  it("writes the day and the end", () => {
    const { rerender } = render(<QuarantineDayTile day={5} fish="Neon tetras" />);
    expect(screen.getByText("Day 5 of 14")).toBeInTheDocument();
    expect(screen.getByText("9 days to go")).toBeInTheDocument();
    rerender(<QuarantineDayTile day={13} />);
    expect(screen.getByText("1 day to go")).toBeInTheDocument();
    rerender(<QuarantineDayTile day={20} />);
    expect(screen.getByText("Day 14 of 14")).toBeInTheDocument();
    expect(screen.getByText("Quarantine over")).toBeInTheDocument();
  });
});
describe("EquipmentLifeRow", () => {
  it("says months left or Replace now", () => {
    const { rerender } = render(<EquipmentLifeRow item="Heater" ageMonths={10} lifeMonths={24} />);
    expect(screen.getByText("14 months left")).toBeInTheDocument();
    expect(screen.getByText("10 of 24 months used")).toBeInTheDocument();
    rerender(<EquipmentLifeRow item="Heater" ageMonths={23} lifeMonths={24} />);
    expect(screen.getByText("1 month left")).toBeInTheDocument();
    rerender(<EquipmentLifeRow item="Heater" ageMonths={24} lifeMonths={24} />);
    expect(screen.getByText("Replace now")).toBeInTheDocument();
  });
});
describe("AlgaeLevelPickerRow", () => {
  it("selects by click and arrows with wrap", () => {
    const f = vi.fn();
    const { rerender } = render(<AlgaeLevelPickerRow value="light" onValueChange={f} />);
    expect(screen.getByRole("radio", { name: /Light/ })).toHaveAttribute("aria-checked", "true");
    fireEvent.keyDown(screen.getByRole("radio", { name: /Light/ }), { key: "ArrowRight" });
    expect(f).toHaveBeenCalledWith("heavy");
    fireEvent.keyDown(screen.getByRole("radio", { name: /Light/ }), { key: "ArrowLeft" });
    expect(f).toHaveBeenCalledWith("none");
    fireEvent.click(screen.getByRole("radio", { name: /Heavy/ }));
    expect(f).toHaveBeenCalledWith("heavy");
    rerender(<AlgaeLevelPickerRow value="heavy" onValueChange={f} />);
    fireEvent.keyDown(screen.getByRole("radio", { name: /Heavy/ }), { key: "ArrowRight" });
    expect(f).toHaveBeenLastCalledWith("none");
  });
});
describe("TankVolumeTile", () => {
  it("shows volume and size", () => {
    render(<TankVolumeTile volume={65} dimensions="60 x 30 x 36 cm" />);
    expect(screen.getByText("65 L")).toBeInTheDocument();
    expect(screen.getByText("60 x 30 x 36 cm")).toBeInTheDocument();
  });
});
describe("TankInhabitantRow", () => {
  it("shows count and care note", () => {
    render(<TankInhabitantRow species="Neon tetra" count={8} size="4 cm" temperament="Peaceful, schooling" />);
    expect(screen.getByText("x 8")).toBeInTheDocument();
    expect(screen.getByText("Peaceful, schooling \u00b7 adult 4 cm")).toBeInTheDocument();
  });
});
describe("SpeciesCompatibilityRow", () => {
  it("writes each verdict", () => {
    const { rerender } = render(<SpeciesCompatibilityRow a="Neon tetra" b="Betta" verdict="caution" note="Fin nipping risk" />);
    expect(screen.getByText("Neon tetra with Betta")).toBeInTheDocument();
    expect(screen.getByText("Use caution")).toBeInTheDocument();
    rerender(<SpeciesCompatibilityRow a="a" b="b" verdict="compatible" />);
    expect(screen.getByText("Compatible")).toBeInTheDocument();
    rerender(<SpeciesCompatibilityRow a="a" b="b" verdict="avoid" />);
    expect(screen.getByText("Avoid")).toBeInTheDocument();
  });
});
