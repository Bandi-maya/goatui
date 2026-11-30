import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { WindCompassTile } from "../src/components/wind-compass-tile";
import { SunArcTile } from "../src/components/sun-arc-tile";
import { LocationChipSwitcher } from "../src/components/location-chip-switcher";
import { SevereAlertBanner } from "../src/components/severe-alert-banner";
import { RadarScrubberControls } from "../src/components/radar-scrubber-controls";
import { TemperatureUnitToggle } from "../src/components/temperature-unit-toggle";

describe("WindCompassTile", () => {
  it("names the direction in words", () => {
    render(<WindCompassTile speed={18.4} direction={315} gust={30} />);
    expect(screen.getByRole("group", { name: "Wind 18 km/h from NW, gusts 30 km/h" })).toBeInTheDocument();
    expect(screen.getByText("From NW")).toBeInTheDocument();
  });
  it("wraps negative bearings", () => {
    render(<WindCompassTile speed={5} direction={-90} unit="mph" />);
    expect(screen.getByText("From W")).toBeInTheDocument();
  });
});

describe("SunArcTile", () => {
  it("says where the sun is", () => {
    const { rerender } = render(<SunArcTile sunrise="06:00" sunset="18:30" now="12:00" />);
    expect(screen.getByText("Sun is up · 12 h 30 m of daylight")).toBeInTheDocument();
    rerender(<SunArcTile sunrise="06:00" sunset="18:30" now="05:00" />);
    expect(screen.getByText(/Before sunrise/)).toBeInTheDocument();
    rerender(<SunArcTile sunrise="06:00" sunset="18:30" now="21:00" />);
    expect(screen.getByText(/Sun has set/)).toBeInTheDocument();
  });
  it("drops the state on bad times", () => {
    render(<SunArcTile sunrise="nope" sunset="18:30" now="12:00" />);
    expect(screen.queryByText(/daylight/)).toBeNull();
  });
});

describe("LocationChipSwitcher", () => {
  it("is a radio group that selects one", () => {
    const onValueChange = vi.fn();
    render(<LocationChipSwitcher locations={["Pune", "Delhi", "Goa"]} onValueChange={onValueChange} />);
    expect(screen.getByRole("radio", { name: "Pune" })).toBeChecked();
    fireEvent.click(screen.getByRole("radio", { name: "Goa" }));
    expect(onValueChange).toHaveBeenCalledWith("Goa");
    expect(screen.getByRole("radio", { name: "Goa" })).toBeChecked();
  });
  it("follows a controlled value", () => {
    render(<LocationChipSwitcher locations={["Pune", "Delhi"]} value="Delhi" />);
    fireEvent.click(screen.getByRole("radio", { name: "Pune" }));
    expect(screen.getByRole("radio", { name: "Delhi" })).toBeChecked();
  });
});

describe("SevereAlertBanner", () => {
  it("announces a warning as an alert with the level word", () => {
    const onDismiss = vi.fn();
    render(<SevereAlertBanner severity="warning" title="Tornado warning" area="Pune district" until="9:30 PM" onDismiss={onDismiss} />);
    expect(screen.getByRole("alert")).toHaveTextContent("Warning");
    expect(screen.getByText("Pune district · Until 9:30 PM")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Dismiss" }));
    expect(onDismiss).toHaveBeenCalled();
  });
  it("uses status for lower levels", () => {
    render(<SevereAlertBanner severity="watch" title="Flood watch" />);
    expect(screen.getByRole("status")).toHaveTextContent("Watch");
    expect(screen.queryByRole("button")).toBeNull();
  });
});

describe("RadarScrubberControls", () => {
  const frames = ["2:00 PM", "2:10 PM", "2:20 PM"];
  it("steps, disables at the ends and toggles play", () => {
    const onFrameChange = vi.fn(); const onPlayingChange = vi.fn();
    render(<RadarScrubberControls frames={frames} onFrameChange={onFrameChange} onPlayingChange={onPlayingChange} />);
    expect(screen.getByText("Frame 1 of 3 · 2:00 PM")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Previous frame" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Next frame" }));
    expect(onFrameChange).toHaveBeenCalledWith(1);
    fireEvent.click(screen.getByRole("button", { name: "Play" }));
    expect(onPlayingChange).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Pause" })).toHaveAttribute("aria-pressed", "true");
  });
  it("scrubs with the slider", () => {
    render(<RadarScrubberControls frames={frames} />);
    fireEvent.change(screen.getByRole("slider", { name: "Radar frame" }), { target: { value: "2" } });
    expect(screen.getByText("Frame 3 of 3 · 2:20 PM")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Next frame" })).toBeDisabled();
  });
});

describe("TemperatureUnitToggle", () => {
  it("switches units", () => {
    const onValueChange = vi.fn();
    render(<TemperatureUnitToggle onValueChange={onValueChange} />);
    expect(screen.getByRole("radio", { name: "Celsius" })).toBeChecked();
    fireEvent.click(screen.getByRole("radio", { name: "Fahrenheit" }));
    expect(onValueChange).toHaveBeenCalledWith("F");
    expect(screen.getByRole("radio", { name: "Fahrenheit" })).toBeChecked();
  });
});
