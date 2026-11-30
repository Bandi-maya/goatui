import * as React from "react";
import { describe, expect, it, vi, afterEach } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { BreathingGuide } from "../src/components/breathing-guide";
import { SleepHypnogram } from "../src/components/sleep-hypnogram";
import { WindDownSteps } from "../src/components/wind-down-steps";
import { MoodGridPicker } from "../src/components/mood-grid-picker";
import { BellIntervalRow } from "../src/components/bell-interval-row";
import { AmbientMixerRow } from "../src/components/ambient-mixer-row";
import { SleepScoreTile, scoreBand } from "../src/components/sleep-score-tile";
import { SmartAlarmWindow } from "../src/components/smart-alarm-window";
import { GratitudeEntryCard } from "../src/components/gratitude-entry-card";
import { MindfulMinutesBar, mindfulStreak } from "../src/components/mindful-minutes-bar";
import { BodyScanSteps } from "../src/components/body-scan-steps";
import { SleepDebtMeter, sleepDebt } from "../src/components/sleep-debt-meter";

afterEach(() => { vi.useRealTimers(); });

describe("sleep and meditation family", () => {
  it("BreathingGuide steps through phases with fake timers and counts breaths", () => {
    vi.useFakeTimers();
    const cycle = vi.fn(), run = vi.fn();
    render(<BreathingGuide pattern={{ inhale: 2, exhale: 2 }} onCycle={cycle} onRunningChange={run} />);
    expect(screen.getByText("Ready")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Start" }));
    expect(run).toHaveBeenCalledWith(true);
    expect(screen.getByText("Breathe in")).toBeTruthy();
    act(() => { vi.advanceTimersByTime(2000); });
    expect(screen.getByText("Breathe out")).toBeTruthy();
    act(() => { vi.advanceTimersByTime(2000); });
    expect(cycle).toHaveBeenCalledWith(1);
    expect(screen.getByText(/1 breath\./)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Pause" }));
    expect(screen.getByRole("button", { name: "Resume" })).toBeTruthy();
  });
  it("SleepHypnogram totals minutes per stage", () => {
    render(<SleepHypnogram startTime="23:00" spans={[{ stage: "light", start: 0, end: 90 }, { stage: "deep", start: 90, end: 150 }, { stage: "rem", start: 150, end: 180 }, { stage: "awake", start: 180, end: 185 }]} />);
    expect(screen.getByRole("img").getAttribute("aria-label")).toContain("Deep 60 minutes");
    expect(screen.getByText("1 h 30 min")).toBeTruthy();
    expect(screen.getByText("02:05")).toBeTruthy();
  });
  it("WindDownSteps places times back from bedtime and checks", () => {
    const fn = vi.fn();
    render(<WindDownSteps bedtime="23:00" onCheckedChange={fn} steps={[{ id: "a", label: "Dim lights", minutesBefore: 60 }, { id: "b", label: "Brush teeth", minutesBefore: 15 }]} />);
    expect(screen.getByText("22:00")).toBeTruthy();
    expect(screen.getByText("2 of 2 steps left")).toBeTruthy();
    fireEvent.click(screen.getByLabelText(/Dim lights/));
    expect(fn).toHaveBeenCalledWith(["a"]);
    expect(screen.getByText("1 of 2 steps left")).toBeTruthy();
  });
  it("MoodGridPicker names the chosen mood", () => {
    const fn = vi.fn();
    render(<MoodGridPicker onValueChange={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Calm and bright" }));
    expect(fn).toHaveBeenCalledWith({ energy: 2, calm: 2 });
    expect(screen.getByText("Calm and bright", { selector: "p" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Calm and bright" }).getAttribute("aria-pressed")).toBe("true");
  });
  it("BellIntervalRow toggles and picks minutes", () => {
    const en = vi.fn(), mn = vi.fn(), pv = vi.fn();
    render(<BellIntervalRow onEnabledChange={en} onMinutesChange={mn} onPreview={pv} />);
    expect(screen.getByText("Rings every 5 minutes")).toBeTruthy();
    fireEvent.click(screen.getByLabelText("10 minutes"));
    expect(mn).toHaveBeenCalledWith(10);
    fireEvent.click(screen.getByRole("button", { name: "Hear it" }));
    expect(pv).toHaveBeenCalled();
    fireEvent.click(screen.getByRole("switch"));
    expect(en).toHaveBeenCalledWith(false);
    expect(screen.getByText(/only the end bell rings/)).toBeTruthy();
  });
  it("AmbientMixerRow changes volume and mutes", () => {
    const vol = vi.fn(), mute = vi.fn();
    render(<AmbientMixerRow label="Rain" onLevelChange={vol} onMutedChange={mute} />);
    fireEvent.change(screen.getByLabelText("Rain"), { target: { value: "70" } });
    expect(vol).toHaveBeenCalledWith(70);
    expect(screen.getByText("70%")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Mute Rain" }));
    expect(mute).toHaveBeenCalledWith(true);
    expect(screen.getByText("Muted")).toBeTruthy();
  });
  it("SleepScoreTile writes the band and change", () => {
    expect(scoreBand(49)).toBe("Poor"); expect(scoreBand(85)).toBe("Great");
    render(<SleepScoreTile score={78} previous={70} factors={[{ id: "d", label: "Duration", value: 90 }]} />);
    expect(screen.getByRole("img").getAttribute("aria-label")).toBe("Sleep score 78 of 100, Good");
    expect(screen.getByText("+8 from before")).toBeTruthy();
    expect(screen.getByRole("progressbar", { name: "Duration" })).toBeTruthy();
  });
  it("SmartAlarmWindow shows the window as clock times", () => {
    const fn = vi.fn();
    render(<SmartAlarmWindow onValueChange={fn} />);
    expect(screen.getByText("06:40")).toBeTruthy();
    fireEvent.click(screen.getByLabelText("30 minutes"));
    expect(fn).toHaveBeenLastCalledWith({ time: "07:00", windowMinutes: 30 });
    expect(screen.getByText("06:30")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Wake me by"), { target: { value: "06:15" } });
    expect(screen.getByText("05:45")).toBeTruthy();
  });
  it("GratitudeEntryCard gates Save on one line", () => {
    const save = vi.fn();
    render(<GratitudeEntryCard dateLabel="Tuesday 3 November" onSave={save} />);
    const b = screen.getByRole("button", { name: "Save entry" }) as HTMLButtonElement;
    expect(b.disabled).toBe(true);
    expect(screen.getByText("0 of 3 written")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Gratitude 1"), { target: { value: "Good coffee" } });
    expect(b.disabled).toBe(false);
    expect(screen.getByText("1 of 3 written")).toBeTruthy();
    fireEvent.click(b);
    expect(save).toHaveBeenCalledWith(["Good coffee", "", ""]);
  });
  it("MindfulMinutesBar counts the streak and marks goal days", () => {
    const days = [{ id: "a", label: "Mon", minutes: 5 }, { id: "b", label: "Tue", minutes: 12 }, { id: "c", label: "Wed", minutes: 15 }];
    expect(mindfulStreak(days, 10)).toBe(2);
    render(<MindfulMinutesBar days={days} goal={10} />);
    expect(screen.getByText(/2 days at 10 min or more/)).toBeTruthy();
    expect(screen.getByLabelText("Wed: 15 minutes, goal met")).toBeTruthy();
    expect(screen.getByLabelText("Mon: 5 minutes")).toBeTruthy();
  });
  it("BodyScanSteps moves with chevron buttons", () => {
    const fn = vi.fn();
    render(<BodyScanSteps regions={["Feet", "Calves", "Thighs"]} onIndexChange={fn} />);
    expect((screen.getByRole("button", { name: "Previous region" }) as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "Next region" }));
    expect(fn).toHaveBeenCalledWith(1);
    expect(screen.getByText("Step 2 of 3")).toBeTruthy();
    expect(screen.getByText("Now")).toBeTruthy();
    expect(screen.getByText(", done")).toBeTruthy();
  });
  it("SleepDebtMeter adds up the shortfall in words", () => {
    const nights = [{ id: "a", label: "Mon", hours: 6 }, { id: "b", label: "Tue", hours: 7.5 }, { id: "c", label: "Wed", hours: 8.5 }];
    expect(sleepDebt(nights)).toBe(2);
    render(<SleepDebtMeter nights={nights} />);
    expect(screen.getByText(/Mild debt/)).toBeTruthy();
    expect(screen.getByText(/120 min short/)).toBeTruthy();
    expect(screen.getByRole("meter").getAttribute("aria-valuetext")).toBe("2 hours, Mild debt");
  });
});
