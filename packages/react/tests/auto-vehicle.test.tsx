import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { ChargingStatusCard } from "../src/components/charging-status-card";
import { VehicleHealthSummary } from "../src/components/vehicle-health-summary";
import { TirePressureDiagram } from "../src/components/tire-pressure-diagram";
import { MaintenanceScheduleRow } from "../src/components/maintenance-schedule-row";
import { VehicleEnergyLog } from "../src/components/vehicle-energy-log";
import { RangeMeter } from "../src/components/range-meter";

describe("ChargingStatusCard", () => {
  it("shows rate and time left and asks to stop", () => {
    const onToggle = vi.fn();
    render(<ChargingStatusCard percent={54} state="charging" power={11} minutesLeft={95} limit={80} onToggle={onToggle} />);
    expect(screen.getByText(/11 kW · 1 h 35 min left · limit 80%/)).toBeInTheDocument();
    expect(screen.getByRole("meter", { name: "Battery level" })).toHaveAttribute("aria-valuenow", "54");
    fireEvent.click(screen.getByRole("button", { name: "Stop charging" }));
    expect(onToggle).toHaveBeenCalledWith("stop");
  });
  it("hides the button without a handler and offers start when idle", () => {
    const { rerender } = render(<ChargingStatusCard percent={20} state="idle" />);
    expect(screen.queryByRole("button")).toBeNull();
    const onToggle = vi.fn();
    rerender(<ChargingStatusCard percent={20} state="idle" onToggle={onToggle} />);
    fireEvent.click(screen.getByRole("button", { name: "Start charging" }));
    expect(onToggle).toHaveBeenCalledWith("start");
  });
});

describe("VehicleHealthSummary", () => {
  it("summarises the worst status in words", () => {
    render(<VehicleHealthSummary items={[{ id: "a", label: "Brakes", status: "ok" }, { id: "b", label: "Battery", status: "alert" }, { id: "c", label: "Wipers", status: "warn" }]} />);
    expect(screen.getByRole("status")).toHaveTextContent("1 needs attention");
    expect(screen.getByText("Check soon")).toBeInTheDocument();
  });
  it("says all ok", () => {
    render(<VehicleHealthSummary items={[{ id: "a", label: "Brakes", status: "ok" }]} />);
    expect(screen.getByRole("status")).toHaveTextContent("All systems OK");
  });
});

describe("TirePressureDiagram", () => {
  it("flags wheels outside the range", () => {
    render(<TirePressureDiagram pressures={{ fl: 32, fr: 28, rl: 33, rr: 40 }} />);
    expect(screen.getByLabelText("Front left 32 psi, ok")).toBeInTheDocument();
    expect(screen.getByLabelText("Front right 28 psi, low")).toBeInTheDocument();
    expect(screen.getByLabelText("Rear right 40 psi, high")).toBeInTheDocument();
  });
});

describe("MaintenanceScheduleRow", () => {
  it("marks done and reports", () => {
    const onDoneChange = vi.fn();
    render(<MaintenanceScheduleRow task="Oil change" due="Due at 45,000 km" overdue onDoneChange={onDoneChange} />);
    expect(screen.getByText("Overdue · Due at 45,000 km")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("checkbox", { name: "Oil change done" }));
    expect(onDoneChange).toHaveBeenCalledWith(true);
    expect(screen.getByText("Done")).toBeInTheDocument();
  });
});

describe("VehicleEnergyLog", () => {
  it("totals amount and cost", () => {
    render(<VehicleEnergyLog entries={[{ id: "1", date: "1 Nov", amount: 30, cost: 9 }, { id: "2", date: "8 Nov", amount: 22.5, cost: 6.75 }]} />);
    expect(screen.getByRole("table", { name: "Energy log" })).toBeInTheDocument();
    expect(screen.getByText("52.5")).toBeInTheDocument();
    expect(screen.getByText("$15.75")).toBeInTheDocument();
  });
  it("drops the cost column without costs", () => {
    render(<VehicleEnergyLog entries={[{ id: "1", date: "1 Nov", amount: 30 }]} />);
    expect(screen.queryByText("Cost")).toBeNull();
  });
});

describe("RangeMeter", () => {
  it("warns under the reserve", () => {
    const { rerender } = render(<RangeMeter range={320} full={450} />);
    expect(screen.queryByRole("status")).toBeNull();
    rerender(<RangeMeter range={30} full={450} />);
    expect(screen.getByRole("status")).toHaveTextContent("Low range");
    expect(screen.getByRole("meter", { name: "Remaining range" })).toHaveAttribute("aria-valuenow", "30");
  });
});
