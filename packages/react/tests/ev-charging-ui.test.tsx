import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  ChargingCurveStrip,
  VehicleToLoadRow,
  RegenBrakingModeRow,
  ConnectorCompatibilityCard,
  BatterySwapRow,
  DemandResponseRow,
  DriveEfficiencyRow,
  ChargerLoadBalanceRow,
  BatteryCellBalanceRow,
  BatteryStorageModeRow,
  BatteryPassportCard,
  StationAmenitiesRow,
} from "../src";

describe("EV charging session components", () => {
  it("ChargingCurveStrip spotlights a point", () => {
    render(<ChargingCurveStrip />);
    expect(screen.getByText(/peak 122 kw/i)).toBeInTheDocument();
    const bar = screen.getByRole("listitem", { name: /52 kilowatts at 70%/i });
    fireEvent.click(bar);
    expect(bar).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("52 kW at 70%")).toBeInTheDocument();
    expect(screen.getByText(/tapers after 80%/i)).toBeInTheDocument();
  });

  it("VehicleToLoadRow starts and stops export", () => {
    const onToggle = vi.fn();
    render(<VehicleToLoadRow onToggle={onToggle} />);
    expect(screen.getByText(/~9 h/)).toBeInTheDocument();
    expect(screen.getByText(/stops at 20%/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /start export/i }));
    expect(onToggle).toHaveBeenCalledWith(true);
    expect(screen.getByText("Powering the house")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /stop export/i }));
    expect(onToggle).toHaveBeenCalledWith(false);
  });

  it("RegenBrakingModeRow picks one-pedal", () => {
    const onChange = vi.fn();
    render(<RegenBrakingModeRow onChange={onChange} />);
    expect(screen.getByText(/standard: everyday balance/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("radio", { name: /one-pedal/i }));
    expect(onChange).toHaveBeenCalledWith("one-pedal");
    expect(screen.getByText(/one-pedal: stops without the brake/i)).toBeInTheDocument();
  });

  it("ConnectorCompatibilityCard confirms the fit", () => {
    render(<ConnectorCompatibilityCard />);
    expect(screen.getByText(/samplecharge hub, orr fits/i)).toBeInTheDocument();
    expect(screen.getAllByText("CCS2").length).toBe(2);
    render(<ConnectorCompatibilityCard carPlug="GBT" />);
    expect(screen.getByText(/does not fit your gbt port/i)).toBeInTheDocument();
  });

  it("BatterySwapRow reserves a pack", () => {
    const onReserve = vi.fn();
    render(<BatterySwapRow onReserve={onReserve} />);
    expect(screen.getByText("3/8 packs charged")).toBeInTheDocument();
    expect(screen.getByText(/swap takes ~4 min/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /reserve a pack/i }));
    expect(onReserve).toHaveBeenCalled();
    expect(screen.getByText(/pack held for 15 min/i)).toBeInTheDocument();
  });

  it("DemandResponseRow accepts the pause", () => {
    const onAnswer = vi.fn();
    render(<DemandResponseRow onAnswer={onAnswer} />);
    expect(screen.getByText(/pause charging 7-8 pm today/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /pause and earn/i }));
    expect(onAnswer).toHaveBeenCalledWith(true);
    expect(screen.getByText(/rs 40 credit lands on your bill/i)).toBeInTheDocument();
  });

  it("DriveEfficiencyRow beats the rating", () => {
    render(<DriveEfficiencyRow />);
    expect(screen.getByText("13.8")).toBeInTheDocument();
    expect(screen.getByText(/5% vs rated 14.5/i)).toBeInTheDocument();
    expect(screen.getByText(/better than the rated figure/i)).toBeInTheDocument();
  });

  it("ChargerLoadBalanceRow shows the split", () => {
    render(<ChargerLoadBalanceRow />);
    expect(screen.getByText("Car slowed")).toBeInTheDocument();
    expect(
      screen.getByLabelText(/car 4 kilowatts, home 3.2 kilowatts/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/car slowed while ac \+ geyser running/i)).toBeInTheDocument();
  });

  it("BatteryCellBalanceRow balances overnight", () => {
    const onBalance = vi.fn();
    render(<BatteryCellBalanceRow onBalance={onBalance} />);
    expect(screen.getByText(/max drift 30 mv/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /balance overnight/i }));
    expect(onBalance).toHaveBeenCalled();
    expect(screen.getByText("Balanced")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /balanced overnight/i })).toBeDisabled();
  });

  it("BatteryStorageModeRow switches to storage", () => {
    const onChange = vi.fn();
    render(<BatteryStorageModeRow onChange={onChange} />);
    expect(screen.getByText(/daily driving: the car will charge to 80%/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("radio", { name: /parked 2\+ weeks/i }));
    expect(onChange).toHaveBeenCalledWith("storage");
    expect(screen.getByText(/parked 2\+ weeks: the car will hold at 60%/i)).toBeInTheDocument();
  });

  it("BatteryPassportCard lists the facts", () => {
    render(<BatteryPassportCard />);
    expect(screen.getByText(/pk-2024-8f42/i)).toBeInTheDocument();
    expect(screen.getByText("LFP prismatic")).toBeInTheDocument();
    expect(screen.getByText("4.1 t CO2e")).toBeInTheDocument();
  });

  it("StationAmenitiesRow pins notes", () => {
    const onToggle = vi.fn();
    render(<StationAmenitiesRow onToggle={onToggle} />);
    fireEvent.click(screen.getByRole("button", { name: "Cafe" }));
    expect(onToggle).toHaveBeenCalledWith("Cafe", true);
    expect(screen.getByText("Noted: Cafe.")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Wi-Fi" }));
    expect(screen.getByText("Noted: Cafe, Wi-Fi.")).toBeInTheDocument();
  });
});
