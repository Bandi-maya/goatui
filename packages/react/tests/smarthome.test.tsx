import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { DeviceTile } from "../src/components/device-tile";
import { ThermostatDial } from "../src/components/thermostat-dial";
import { RoomSceneChips } from "../src/components/room-scene-chips";
import { EnergyUsageBars } from "../src/components/energy-usage-bars";
import { CameraGridTile } from "../src/components/camera-grid-tile";
import { LockStatusCard } from "../src/components/lock-status-card";
import { ThermostatDialWorker } from "../src/components/thermostat-dial-worker";
import { DeviceTileWorker } from "../src/components/device-tile-worker";

describe("DeviceTile", () => {
  it("ignores clicks when disabled", () => {
    const f = vi.fn();
    render(<DeviceTile name="Fan" disabled onOnChange={f} />);
    fireEvent.click(screen.getByRole("switch"));
    expect(f).not.toHaveBeenCalled();
  });
});


describe("RoomSceneChips", () => {
  const scenes = [{ id: "a", label: "Movie" }, { id: "b", label: "Relax" }, { id: "c", label: "Away" }];
  it("selects with arrow keys and wraps", () => {
    const onValueChange = vi.fn();
    render(<RoomSceneChips scenes={scenes} defaultValue="c" onValueChange={onValueChange} />);
    fireEvent.keyDown(screen.getByRole("radio", { name: "Away" }), { key: "ArrowRight" });
    expect(onValueChange).toHaveBeenCalledWith("a");
    expect(screen.getByRole("radio", { name: "Movie" })).toHaveAttribute("aria-checked", "true");
  });
  it("uses a roving tab stop", () => {
    render(<RoomSceneChips scenes={scenes} defaultValue="b" />);
    expect(screen.getByRole("radio", { name: "Relax" })).toHaveAttribute("tabindex", "0");
    expect(screen.getByRole("radio", { name: "Movie" })).toHaveAttribute("tabindex", "-1");
  });
});

describe("EnergyUsageBars", () => {
  it("labels each bar and marks the peak", () => {
    render(<EnergyUsageBars data={[{ label: "Mon", kwh: 8 }, { label: "Tue", kwh: 14.5 }]} />);
    expect(screen.getByLabelText("Tue 14.5 kWh, peak")).toBeInTheDocument();
    expect(screen.getByLabelText("Mon 8 kWh")).toBeInTheDocument();
    expect(screen.getByText("22.5 kWh total")).toBeInTheDocument();
  });
});

describe("CameraGridTile", () => {
  it("describes status and opens", () => {
    const onClick = vi.fn();
    render(<CameraGridTile name="Porch" status="recording" motion onClick={onClick} />);
    const b = screen.getByRole("button", { name: "Porch, recording, motion detected" });
    fireEvent.click(b);
    expect(onClick).toHaveBeenCalled();
  });
});

describe("LockStatusCard", () => {
  it("unlocks and flags low battery", () => {
    const onLockedChange = vi.fn();
    render(<LockStatusCard name="Front door" battery={12} onLockedChange={onLockedChange} />);
    expect(screen.getByRole("status")).toHaveTextContent("Locked");
    expect(screen.getByText("Low battery 12%")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Unlock" }));
    expect(onLockedChange).toHaveBeenCalledWith(false);
    expect(screen.getByRole("status")).toHaveTextContent("Unlocked");
    expect(screen.getByRole("button", { name: "Lock" })).toBeInTheDocument();
  });
});

describe("restored tests (recovered from worker patches)", () => {
  const ThermostatDial = ThermostatDialWorker;
  const DeviceTile = DeviceTileWorker;
  it("toggles as a switch and reports", () => {
    const onOnChange = vi.fn();
    render(<DeviceTile name="Lamp" room="Study" status="70%" onOnChange={onOnChange} />);
    const sw = screen.getByRole("switch", { name: "Lamp" });
    expect(sw).toHaveAttribute("aria-checked", "false");
    fireEvent.click(sw);
    expect(sw).toHaveAttribute("aria-checked", "true");
    expect(onOnChange).toHaveBeenCalledWith(true);
  });

  it("stays put when controlled", () => {
    render(<DeviceTile name="Fan" on={false} />);
    fireEvent.click(screen.getByRole("switch"));
    expect(screen.getByRole("switch")).toHaveAttribute("aria-checked", "false");
  });

  it("steps and clamps", () => {
    const onValueChange = vi.fn();
    render(<ThermostatDial defaultValue={29.5} max={30} onValueChange={onValueChange} current={22} />);
    fireEvent.click(screen.getByRole("button", { name: "Increase temperature" }));
    expect(onValueChange).toHaveBeenCalledWith(30);
    expect(screen.getByRole("button", { name: "Increase temperature" })).toBeDisabled();
    expect(document.querySelector("output")!.textContent).toContain("30.0");
    expect(screen.getByText("Now 22°C")).toBeInTheDocument();
  });

  it("decreases", () => {
    render(<ThermostatDial defaultValue={21} />);
    fireEvent.click(screen.getByRole("button", { name: "Decrease temperature" }));
    expect(document.querySelector("output")!.textContent).toContain("20.5");
  });
});
