import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  VacuumRobotStatusTile,
  SumpPumpStatusRow,
  WaterSoftenerSaltRow,
  BreakerPanelGrid,
  ChimeMelodyPickerRow,
  StandingDeskPresetRow,
  BedClimateZoneRow,
  ContactSensorBoard,
  WasherCycleCard,
  CeilingFanSpeedRow,
  BlindsPositionRow,
  HotWaterOnDemandRow,
} from "../src";

describe("smart home control components", () => {
  it("VacuumRobotStatusTile returns to dock", () => {
    const onDock = vi.fn();
    render(<VacuumRobotStatusTile onDock={onDock} />);
    expect(screen.getByText("Cleaning, 68%")).toBeInTheDocument();
    expect(screen.getByText("Bin 70%")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /return to dock/i }));
    expect(onDock).toHaveBeenCalled();
    expect(screen.getByText("Returning to dock")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /heading home/i })).toBeDisabled();
  });

  it("SumpPumpStatusRow runs the self-test", () => {
    const onTest = vi.fn();
    render(<SumpPumpStatusRow onTest={onTest} />);
    expect(screen.getByText("14 cycles")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /run self-test/i }));
    expect(onTest).toHaveBeenCalled();
    expect(screen.getByText(/self-test passed/i)).toBeInTheDocument();
  });

  it("WaterSoftenerSaltRow queues a regeneration", () => {
    const onRegenerate = vi.fn();
    render(<WaterSoftenerSaltRow onRegenerate={onRegenerate} />);
    expect(screen.getByText("Salt low")).toBeInTheDocument();
    expect(screen.getByText(/thursday, 2 am/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /regenerate now/i }));
    expect(onRegenerate).toHaveBeenCalled();
    expect(screen.getByText(/queued for tonight/i)).toBeInTheDocument();
  });

  it("BreakerPanelGrid flags the tripped circuit", () => {
    const onFlag = vi.fn();
    render(<BreakerPanelGrid onFlag={onFlag} />);
    expect(screen.getByText("1 tripped")).toBeInTheDocument();
    const cell = screen.getByRole("button", { name: /kitchen sockets, tripped 3:12 pm/i });
    fireEvent.click(cell);
    expect(onFlag).toHaveBeenCalledWith(
      expect.objectContaining({ name: "Kitchen sockets", state: "tripped" })
    );
    expect(screen.getByText("Flagged for electrician")).toBeInTheDocument();
  });

  it("ChimeMelodyPickerRow picks and previews", () => {
    const onChange = vi.fn();
    render(<ChimeMelodyPickerRow onChange={onChange} />);
    fireEvent.click(screen.getByRole("radio", { name: "Westminster" }));
    expect(onChange).toHaveBeenCalledWith("Westminster");
    expect(screen.getByRole("radio", { name: "Westminster" })).toHaveAttribute(
      "aria-checked",
      "true"
    );
    fireEvent.click(screen.getByRole("button", { name: /^preview$/i }));
    expect(screen.getByText(/playing westminster on the hallway chime/i)).toBeInTheDocument();
  });

  it("StandingDeskPresetRow moves to a preset", () => {
    const onChange = vi.fn();
    render(<StandingDeskPresetRow onChange={onChange} />);
    expect(screen.getByText("72")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("radio", { name: /stand, 110 centimeters/i }));
    expect(onChange).toHaveBeenCalledWith(
      expect.objectContaining({ name: "Stand", heightCm: 110 })
    );
    expect(screen.getByText("110")).toBeInTheDocument();
  });

  it("BedClimateZoneRow warms one side only", () => {
    const onChange = vi.fn();
    render(<BedClimateZoneRow onChange={onChange} />);
    fireEvent.click(screen.getByRole("button", { name: /warm right side/i }));
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ name: "Right" }), 29);
    expect(screen.getByText("29°")).toBeInTheDocument();
    expect(screen.getByText("30°")).toBeInTheDocument();
  });

  it("ContactSensorBoard rechecks sensors", () => {
    const onRecheck = vi.fn();
    render(<ContactSensorBoard onRecheck={onRecheck} />);
    expect(screen.getByText("1 open")).toBeInTheDocument();
    expect(screen.getByText("Balcony door")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /recheck sensors/i }));
    expect(onRecheck).toHaveBeenCalled();
    expect(screen.getByText(/all sensors answered/i)).toBeInTheDocument();
  });

  it("WasherCycleCard pauses the cycle", () => {
    const onPause = vi.fn();
    render(<WasherCycleCard onPause={onPause} />);
    expect(screen.getByText("Rinse").closest("li")).toHaveAttribute("aria-current", "step");
    expect(screen.getByText("24 min left")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /^pause$/i }));
    expect(onPause).toHaveBeenCalledWith(true);
    expect(screen.getByText("Paused")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /resume cycle/i })).toBeInTheDocument();
  });

  it("CeilingFanSpeedRow sets speed and reverses", () => {
    const onSpeedChange = vi.fn();
    const onReverse = vi.fn();
    render(<CeilingFanSpeedRow onSpeedChange={onSpeedChange} onReverse={onReverse} />);
    fireEvent.click(screen.getByRole("radio", { name: /speed 5/i }));
    expect(onSpeedChange).toHaveBeenCalledWith(5);
    expect(screen.getByText(/speed 5/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /reverse for winter/i }));
    expect(onReverse).toHaveBeenCalledWith(true);
    expect(screen.getByText(/winter mode/i)).toBeInTheDocument();
  });

  it("BlindsPositionRow applies a preset", () => {
    const onChange = vi.fn();
    render(<BlindsPositionRow onChange={onChange} />);
    expect(screen.getByText("50% open")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("radio", { name: "Open" }));
    expect(onChange).toHaveBeenCalledWith(100);
    expect(screen.getByText("100% open")).toBeInTheDocument();
  });

  it("HotWaterOnDemandRow starts and stops the pump", () => {
    const onToggle = vi.fn();
    render(<HotWaterOnDemandRow onToggle={onToggle} />);
    expect(screen.getByText(/skip the cold wait/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /get hot water now/i }));
    expect(onToggle).toHaveBeenCalledWith(true);
    expect(screen.getByText(/pump running, hot in about 90 seconds/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /stop the pump/i }));
    expect(onToggle).toHaveBeenCalledWith(false);
  });
});
