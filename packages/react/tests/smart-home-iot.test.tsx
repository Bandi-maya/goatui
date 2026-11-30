import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { DeviceTile } from "../src/components/device-tile";
import { ThermostatDial } from "../src/components/thermostat-dial";
import { LightDimmer } from "../src/components/light-dimmer";
import { SceneButtonGrid } from "../src/components/scene-button-grid";
import { RoomSummaryCard } from "../src/components/room-summary-card";
import { EnergyUsageTile } from "../src/components/energy-usage-tile";
import { DoorLockStatusRow } from "../src/components/door-lock-status-row";
import { CameraFeedTile } from "../src/components/camera-feed-tile";
import { AutomationRuleRow } from "../src/components/automation-rule-row";
import { SensorReadingChip } from "../src/components/sensor-reading-chip";
import { ScheduleTimerRow } from "../src/components/schedule-timer-row";
import { DeviceOfflineHelpCard } from "../src/components/device-offline-help-card";

describe("DeviceTile", () => {
  it("toggles power and reports the new state", () => {
    const onToggle = vi.fn();
    render(<DeviceTile onToggle={onToggle} />);
    const power = screen.getByRole("switch", { name: "Desk lamp power" });
    expect(power).toHaveAttribute("aria-checked", "true");
    fireEvent.click(power);
    expect(onToggle).toHaveBeenCalledWith(false);
    expect(screen.getByText("Off")).toBeInTheDocument();
  });
});

describe("ThermostatDial", () => {
  it("steps the target and clamps at max", () => {
    const onTargetChange = vi.fn();
    render(<ThermostatDial targetC={27} maxC={28} onTargetChange={onTargetChange} />);
    expect(screen.getByText("27°")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Increase target temperature" }));
    expect(onTargetChange).toHaveBeenLastCalledWith(28);
    fireEvent.click(screen.getByRole("button", { name: "Increase target temperature" }));
    expect(onTargetChange).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("button", { name: "Decrease target temperature" }));
    expect(onTargetChange).toHaveBeenLastCalledWith(27);
  });
});

describe("LightDimmer", () => {
  it("changes brightness and color temperature", () => {
    const onBrightnessChange = vi.fn();
    const onTemperatureChange = vi.fn();
    render(<LightDimmer onBrightnessChange={onBrightnessChange} onTemperatureChange={onTemperatureChange} />);
    fireEvent.change(screen.getByLabelText("Brightness"), { target: { value: "40" } });
    expect(onBrightnessChange).toHaveBeenCalledWith(40);
    expect(screen.getByText("40%")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("radio", { name: /Cool/ }));
    expect(onTemperatureChange).toHaveBeenCalledWith("cool");
  });
});

describe("SceneButtonGrid", () => {
  it("activates a scene", () => {
    const onActivate = vi.fn();
    render(<SceneButtonGrid onActivate={onActivate} />);
    expect(screen.getByRole("radio", { name: /Morning/ })).toHaveAttribute("aria-checked", "true");
    fireEvent.click(screen.getByRole("radio", { name: /Movie/ }));
    expect(onActivate).toHaveBeenCalledWith("movie");
    expect(screen.getByRole("radio", { name: /Movie/ })).toHaveAttribute("aria-checked", "true");
  });
});

describe("RoomSummaryCard", () => {
  it("counts active devices and fires All off", () => {
    const onAllOff = vi.fn();
    const onOpen = vi.fn();
    render(<RoomSummaryCard onAllOff={onAllOff} onOpen={onOpen} />);
    expect(screen.getByText("3 of 4 devices on")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Open Living room" }));
    expect(onOpen).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("button", { name: "All off" }));
    expect(onAllOff).toHaveBeenCalledTimes(1);
  });
});

describe("EnergyUsageTile", () => {
  it("shows today and the downward delta", () => {
    render(<EnergyUsageTile />);
    expect(screen.getByText("2.4")).toBeInTheDocument();
    expect(screen.getByText(/12% less than yesterday/)).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Usage for the last 7 days" })).toBeInTheDocument();
  });
});


describe("CameraFeedTile", () => {
  it("shows live badge and offers retry when offline", () => {
    const onRetry = vi.fn();
    const { rerender } = render(<CameraFeedTile />);
    expect(screen.getByText("LIVE")).toBeInTheDocument();
    rerender(<CameraFeedTile status="offline" onRetry={onRetry} />);
    expect(screen.getByText("Camera offline")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Retry" }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});

describe("AutomationRuleRow", () => {
  it("toggles the rule and shows paused state", () => {
    const onToggle = vi.fn();
    render(<AutomationRuleRow onToggle={onToggle} />);
    expect(screen.getByText("At sunset")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("switch", { name: "Enable rule" }));
    expect(onToggle).toHaveBeenCalledWith(false);
    expect(screen.getByText("Paused")).toBeInTheDocument();
  });
});

describe("SensorReadingChip", () => {
  it("renders the reading and selects", () => {
    const onSelect = vi.fn();
    render(<SensorReadingChip onSelect={onSelect} />);
    fireEvent.click(screen.getByRole("button", { name: "Bedroom sensor, 21.5 °C" }));
    expect(onSelect).toHaveBeenCalledTimes(1);
  });
});

describe("ScheduleTimerRow", () => {
  it("toggles the schedule and opens edit", () => {
    const onToggle = vi.fn();
    const onEdit = vi.fn();
    render(<ScheduleTimerRow onToggle={onToggle} onEdit={onEdit} />);
    expect(screen.getByText("in 11h 24m")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Edit schedule for Water heater" }));
    expect(onEdit).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("switch", { name: "Enable Water heater schedule" }));
    expect(onToggle).toHaveBeenCalledWith(false);
    expect(screen.getByText("Off")).toBeInTheDocument();
  });
});

describe("restored tests (recovered from worker patches)", () => {
  it("unlocks and re-locks", () => {
    const onToggle = vi.fn();
    render(<DoorLockStatusRow onToggle={onToggle} />);
    fireEvent.click(screen.getByRole("button", { name: "Unlock Front door" }));
    expect(onToggle).toHaveBeenCalledWith(false);
    expect(screen.getByText(/Unlocked - 2 min ago/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Lock Front door" }));
    expect(onToggle).toHaveBeenLastCalledWith(true);
  });

  it("retries, then shows failed state with support", () => {
    const onRetry = vi.fn();
    const onContactSupport = vi.fn();
    const { rerender } = render(<DeviceOfflineHelpCard onRetry={onRetry} onContactSupport={onContactSupport} />);
    expect(screen.getByRole("alert")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Retry connection/ }));
    expect(onRetry).toHaveBeenCalledTimes(1);
    rerender(<DeviceOfflineHelpCard status="checking" onRetry={onRetry} />);
    expect(screen.getByRole("button", { name: /Checking/ })).toBeDisabled();
    rerender(<DeviceOfflineHelpCard status="failed" onRetry={onRetry} onContactSupport={onContactSupport} />);
    expect(screen.getByText(/Still offline after retry/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Support" }));
    expect(onContactSupport).toHaveBeenCalledTimes(1);
  });
});
