import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { NowPlayingWidget } from "../src/components/now-playing-widget";
import { StepsGoalWidget } from "../src/components/steps-goal-widget";
import { TempGlanceWidget } from "../src/components/temp-glance-widget";
import { NextEventWidget } from "../src/components/next-event-widget";
import { DeviceBatteryRow } from "../src/components/device-battery-row";
import { QuickToggleGrid } from "../src/components/quick-toggle-grid";
import { VerticalLevelSlider } from "../src/components/vertical-level-slider";
import { NotificationBundleCard } from "../src/components/notification-bundle-card";
import { FocusModeChips } from "../src/components/focus-mode-chips";
import { LockClockBlock } from "../src/components/lock-clock-block";
import { AppIconGrid } from "../src/components/app-icon-grid";
import { ScreenTimeWidget } from "../src/components/screen-time-widget";

describe("phone widgets family", () => {
  it("NowPlayingWidget toggles play and shows times", () => {
    const on = vi.fn();
    render(<NowPlayingWidget title="Slow Tide" artist="Mira Vale" position={65} duration={210} onPlayingChange={on} />);
    expect(screen.getByText("1:05")).toBeTruthy();
    expect(screen.getByText("3:30")).toBeTruthy();
    expect(screen.getByText("Paused")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Play" }));
    expect(on).toHaveBeenCalledWith(true);
    expect(screen.getByText("Playing")).toBeTruthy();
  });
  it("StepsGoalWidget says what is left, then goal reached", () => {
    const { rerender } = render(<StepsGoalWidget steps={6200} goal={8000} activeMinutes={34} distanceKm={4.6} />);
    expect(screen.getByText("1,800 to your 8,000 goal")).toBeTruthy();
    rerender(<StepsGoalWidget steps={8100} goal={8000} activeMinutes={40} distanceKm={5.1} />);
    expect(screen.getByText("Goal reached")).toBeTruthy();
  });
  it("TempGlanceWidget words the condition and rain chance", () => {
    render(<TempGlanceWidget place="Harbor Town" temp={18} condition="Light rain" high={21} low={14} rainChance={60} />);
    expect(screen.getByText("Light rain")).toBeTruthy();
    expect(screen.getByText("60% chance of rain")).toBeTruthy();
    expect(screen.getByText(/Celsius/)).toBeTruthy();
  });
  it("NextEventWidget words time until start", () => {
    const { rerender } = render(<NextEventWidget title="Design review" time="10:30 to 11:00" minutesUntil={75} moreToday={2} />);
    expect(screen.getByText("In 1 h 15 min")).toBeTruthy();
    expect(screen.getByText("2 more today.")).toBeTruthy();
    rerender(<NextEventWidget title="Design review" time="10:30 to 11:00" minutesUntil={-5} />);
    expect(screen.getByText("Started 5 min ago")).toBeTruthy();
  });
  it("DeviceBatteryRow labels charging and low", () => {
    render(<DeviceBatteryRow devices={[{ id: "a", name: "Phone", percent: 80, charging: true }, { id: "b", name: "Buds", percent: 12 }]} />);
    expect(screen.getByLabelText("Phone, 80 percent, charging")).toBeTruthy();
    expect(screen.getByLabelText("Buds, 12 percent, low")).toBeTruthy();
  });
  it("QuickToggleGrid flips a switch", () => {
    const on = vi.fn();
    render(<QuickToggleGrid toggles={[{ id: "wifi", label: "Wi-Fi", detail: "Home", on: true }, { id: "bt", label: "Bluetooth" }]} onTileToggle={on} />);
    expect(screen.getByRole("switch", { name: /Wi-Fi/ }).getAttribute("aria-checked")).toBe("true");
    fireEvent.click(screen.getByRole("switch", { name: /Bluetooth/ }));
    expect(on).toHaveBeenCalledWith("bt", true);
    expect(screen.getByRole("switch", { name: /Bluetooth/ }).getAttribute("aria-checked")).toBe("true");
  });
  it("VerticalLevelSlider moves with keys and clamps", () => {
    const ch = vi.fn();
    render(<VerticalLevelSlider label="Brightness" defaultValue={50} onValueChange={ch} />);
    const s = screen.getByRole("slider", { name: "Brightness" });
    fireEvent.keyDown(s, { key: "ArrowUp" });
    expect(ch).toHaveBeenLastCalledWith(55);
    fireEvent.keyDown(s, { key: "End" });
    expect(s.getAttribute("aria-valuenow")).toBe("100");
    fireEvent.keyDown(s, { key: "Home" });
    expect(s.getAttribute("aria-valuetext")).toBe("0 percent");
  });
  it("NotificationBundleCard collapses, expands and clears", () => {
    const clear = vi.fn();
    render(<NotificationBundleCard app="Messages" notes={[1, 2, 3, 4].map((n) => ({ id: String(n), from: `Sam ${n}`, text: `Hi ${n}`, when: "now" }))} onClear={clear} />);
    expect(screen.queryByText("Sam 4")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Show all, 2 more" }));
    expect(screen.getByText("Sam 4")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Clear" }));
    expect(clear).toHaveBeenCalled();
    expect(screen.queryByText("Messages")).toBeNull();
  });
  it("FocusModeChips selects and clears the mode", () => {
    const ch = vi.fn();
    render(<FocusModeChips modes={["Work", "Sleep"]} onValueChange={ch} />);
    expect(screen.getByText("Focus is off")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Work" }));
    expect(screen.getByText("Focus: Work")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Work" }));
    expect(ch).toHaveBeenLastCalledWith(null);
  });
  it("LockClockBlock shows the passed time and date", () => {
    render(<LockClockBlock time="09:41" date="Friday 29 November" extra="Alarm 07:00" />);
    expect(screen.getByText("09:41")).toBeTruthy();
    expect(screen.getByText("Alarm 07:00")).toBeTruthy();
  });
  it("AppIconGrid names badges and opens apps", () => {
    const open = vi.fn();
    render(<AppIconGrid apps={[{ id: "m", label: "Mail", glyph: "Ma", badge: 3 }, { id: "c", label: "Camera", glyph: "Ca" }]} onOpen={open} />);
    fireEvent.click(screen.getByRole("button", { name: "Mail, 3 unread" }));
    expect(open).toHaveBeenCalledWith("m");
    expect(screen.getByRole("button", { name: "Camera" })).toBeTruthy();
  });
  it("ScreenTimeWidget totals and compares", () => {
    render(<ScreenTimeWidget apps={[{ id: "a", name: "Reader", minutes: 70 }, { id: "b", name: "Maps", minutes: 20 }]} yesterdayMinutes={120} />);
    expect(screen.getByText("1 h 30 min")).toBeTruthy();
    expect(screen.getByText("30 min less than yesterday.")).toBeTruthy();
  });
});
