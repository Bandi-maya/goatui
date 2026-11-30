import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { ScheduleRuleRow } from "../src/components/schedule-rule-row";
import { SensorReadingCard } from "../src/components/sensor-reading-card";
import { AutomationBuilderRow } from "../src/components/automation-builder-row";
import { LightDimmerCard } from "../src/components/light-dimmer-card";
import { AirQualityBadge } from "../src/components/air-quality-badge";
import { GarageDoorControl } from "../src/components/garage-door-control";

describe("ScheduleRuleRow", () => {
  it("lists days and toggles", () => {
    const onEnabledChange = vi.fn();
    render(<ScheduleRuleRow title="Porch light" time="18:30" days={[0, 6]} onEnabledChange={onEnabledChange} />);
    expect(screen.getByLabelText("Repeats Monday, Sunday")).toBeInTheDocument();
    const sw = screen.getByRole("switch", { name: "Porch light schedule" });
    expect(sw).toHaveAttribute("aria-checked", "true");
    fireEvent.click(sw);
    expect(onEnabledChange).toHaveBeenCalledWith(false);
    expect(sw).toHaveAttribute("aria-checked", "false");
  });
});

describe("SensorReadingCard", () => {
  it("flags readings outside the range", () => {
    render(<SensorReadingCard label="Humidity" value={72} unit="%" range={{ min: 30, max: 60 }} trend="up" />);
    expect(screen.getByLabelText("Humidity 72 %, high, trending up")).toBeInTheDocument();
  });
  it("says ok inside the range", () => {
    render(<SensorReadingCard label="Temp" value={22} range={{ min: 18, max: 26 }} />);
    expect(screen.getByLabelText("Temp 22, ok")).toBeInTheDocument();
  });
});

describe("AutomationBuilderRow", () => {
  const triggers = [{ id: "motion", label: "Motion" }, { id: "sunset", label: "Sunset" }];
  const actions = [{ id: "on", label: "Lights on" }, { id: "lock", label: "Lock doors" }];
  it("reports changes and removal", () => {
    const onValueChange = vi.fn();
    const onRemove = vi.fn();
    render(<AutomationBuilderRow triggers={triggers} actions={actions} onValueChange={onValueChange} onRemove={onRemove} />);
    fireEvent.change(screen.getByLabelText("Then"), { target: { value: "lock" } });
    expect(onValueChange).toHaveBeenCalledWith({ trigger: "motion", action: "lock" });
    fireEvent.change(screen.getByLabelText("When"), { target: { value: "sunset" } });
    expect(onValueChange).toHaveBeenLastCalledWith({ trigger: "sunset", action: "lock" });
    fireEvent.click(screen.getByRole("button", { name: "Remove automation" }));
    expect(onRemove).toHaveBeenCalled();
  });
});

describe("LightDimmerCard", () => {
  it("changes brightness", () => {
    const onValueChange = vi.fn();
    render(<LightDimmerCard name="Desk" defaultValue={0} onValueChange={onValueChange} />);
    expect(screen.getByText("Off")).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Desk brightness"), { target: { value: "45" } });
    expect(onValueChange).toHaveBeenCalledWith(45);
    expect(screen.getByText("45%")).toBeInTheDocument();
  });
});

describe("AirQualityBadge", () => {
  it("names the band", () => {
    const { rerender } = render(<AirQualityBadge aqi={42} />);
    expect(screen.getByRole("status")).toHaveAccessibleName("Air quality 42, Good");
    rerender(<AirQualityBadge aqi={180} />);
    expect(screen.getByRole("status")).toHaveAccessibleName("Air quality 180, Unhealthy");
  });
});

describe("GarageDoorControl", () => {
  it("flips itself when uncontrolled", () => {
    const onToggle = vi.fn();
    render(<GarageDoorControl onToggle={onToggle} />);
    fireEvent.click(screen.getByRole("button", { name: "Open" }));
    expect(onToggle).toHaveBeenCalledWith("open");
    expect(screen.getByRole("status")).toHaveTextContent("open");
  });
  it("disables while moving", () => {
    render(<GarageDoorControl state="opening" />);
    expect(screen.getByRole("button")).toBeDisabled();
  });
});
