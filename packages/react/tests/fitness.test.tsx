import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { PlateLoadRow } from "../src/components/plate-load-row";
import { RirPicker } from "../src/components/rir-picker";
import { MuscleRecoveryRow } from "../src/components/muscle-recovery-row";
import { WeeklyVolumeBars } from "../src/components/weekly-volume-bars";
import { PersonalRecordRow } from "../src/components/personal-record-row";
import { OneRepMaxRow, estimateOneRepMax } from "../src/components/one-rep-max-row";
import { PlanDayCard } from "../src/components/plan-day-card";
import { HeartRateZoneBar, zoneForBpm } from "../src/components/heart-rate-zone-bar";
import { ActiveDaysStrip, currentRun } from "../src/components/active-days-strip";
import { ProgressPhotoPair } from "../src/components/progress-photo-pair";
import { RoutineTemplateRow } from "../src/components/routine-template-row";
import { WarmupCooldownSteps } from "../src/components/warmup-cooldown-steps";

describe("fitness family", () => {
  it("PlateLoadRow loads plates per side and warns when inexact", () => {
    const { rerender } = render(<PlateLoadRow target={100} />);
    expect(screen.getByRole("img").getAttribute("aria-label")).toBe("Each side: 1 of 25, 1 of 15");
    rerender(<PlateLoadRow target={20} />);
    expect(screen.getByText("Just the bar.")).toBeTruthy();
    rerender(<PlateLoadRow target={61} />);
    expect(screen.getByText(/Closest you can load is 60 kg, 1 kg under/)).toBeTruthy();
  });
  it("RirPicker picks and explains", () => {
    const fn = vi.fn();
    render(<RirPicker onValueChange={fn} />);
    fireEvent.click(screen.getByLabelText("2 reps left, Two more"));
    expect(fn).toHaveBeenCalledWith(2);
    expect(screen.getByText("Two more", { selector: "p" })).toBeTruthy();
  });
  it("MuscleRecoveryRow says ready or hours left", () => {
    const train = vi.fn();
    const { rerender } = render(<MuscleRecoveryRow muscle="Chest" hoursSince={30} onTrain={train} />);
    expect(screen.getByText("Recovering, 18 h left")).toBeTruthy();
    expect(screen.getByRole("img").getAttribute("aria-label")).toBe("63 percent recovered");
    rerender(<MuscleRecoveryRow muscle="Chest" hoursSince={60} onTrain={train} />);
    expect(screen.getByText("Ready")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Train Chest" }));
    expect(train).toHaveBeenCalled();
  });
  it("WeeklyVolumeBars totals and marks today", () => {
    render(<WeeklyVolumeBars todayId="w" goal={60} days={[{ id: "m", label: "Mon", value: 12 }, { id: "t", label: "Tue", value: 0 }, { id: "w", label: "Wed", value: 18 }]} />);
    expect(screen.getByText("30 of 60 sets")).toBeTruthy();
    expect(screen.getByLabelText("Wed: 18 sets, today")).toBeTruthy();
    expect(screen.getByText("30 sets to go")).toBeTruthy();
  });
  it("PersonalRecordRow shows the gain and New", () => {
    render(<PersonalRecordRow lift="Back squat" value={140} previous={135} date="Today" isNew />);
    expect(screen.getByText("+5 kg")).toBeTruthy();
    expect(screen.getByText("New")).toBeTruthy();
    expect(screen.getByText("PR")).toBeTruthy();
  });
  it("OneRepMaxRow estimates with Epley and rejects high reps", () => {
    const fn = vi.fn();
    render(<OneRepMaxRow defaultWeight={100} defaultReps={5} onEstimate={fn} />);
    expect(screen.getByText("117")).toBeTruthy();
    expect(estimateOneRepMax(100, 1)).toBe(100);
    fireEvent.change(screen.getByLabelText("Reps"), { target: { value: "20" } });
    expect(screen.getByText("Use 1 to 12 reps")).toBeTruthy();
    expect(fn).toHaveBeenLastCalledWith({ weight: 100, reps: 20, oneRepMax: null });
  });
  it("PlanDayCard shows state words and starts today", () => {
    const start = vi.fn();
    const { rerender } = render(<PlanDayCard day="Mon" focus="Push" state="today" minutes={50} exercises={[{ id: "a", name: "Bench press", sets: "4 x 6" }]} onStart={start} />);
    fireEvent.click(screen.getByRole("button", { name: "Start workout" }));
    expect(start).toHaveBeenCalled();
    expect(screen.getByText("Bench press")).toBeTruthy();
    rerender(<PlanDayCard day="Tue" state="rest" />);
    expect(screen.getByText("Rest day")).toBeTruthy();
    rerender(<PlanDayCard day="Sun" focus="Pull" state="missed" />);
    expect(screen.getByText("Missed")).toBeTruthy();
  });
  it("HeartRateZoneBar finds the current zone and describes minutes", () => {
    expect(zoneForBpm(150, 190)).toBe(2);
    render(<HeartRateZoneBar minutes={[5, 10, 20, 8, 2]} bpm={150} maxHr={190} />);
    expect(screen.getByText(/zone 3 Aerobic/)).toBeTruthy();
    expect(screen.getByRole("img").getAttribute("aria-label")).toContain("Zone 3 Aerobic 20 minutes");
  });
  it("ActiveDaysStrip counts the run and rest keeps it", () => {
    expect(currentRun(["workout", "rest", "workout", "today"])).toBe(2);
    expect(currentRun(["workout", "missed", "workout", "workout"])).toBe(2);
    render(<ActiveDaysStrip labels={["M", "T", "W", "T"]} days={["workout", "rest", "workout", "today"]} />);
    expect(screen.getByText(/2 workouts in a row/)).toBeTruthy();
    expect(screen.getByLabelText("T: rest day")).toBeTruthy();
  });
  it("ProgressPhotoPair labels both, handles a missing photo and swaps", () => {
    const swap = vi.fn();
    render(<ProgressPhotoPair before={{ date: "1 Sep", caption: "82 kg" }} after={{ src: "a.jpg", alt: "After photo", date: "1 Nov" }} delta="9 weeks, minus 3 kg" onSwap={swap} />);
    expect(screen.getByText("No photo")).toBeTruthy();
    expect(screen.getByAltText("After photo")).toBeTruthy();
    expect(screen.getByText("Before")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Swap order" }));
    expect(swap).toHaveBeenCalled();
  });
  it("RoutineTemplateRow pins, edits and starts", () => {
    const pin = vi.fn(), start = vi.fn(), edit = vi.fn();
    render(<RoutineTemplateRow name="Upper A" exercises={6} minutes={55} lastDone="3 days ago" onPinnedChange={pin} onStart={start} onEdit={edit} />);
    expect(screen.getByText("6 exercises, 55 min, 3 days ago")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Pin Upper A" }));
    expect(pin).toHaveBeenCalledWith(true);
    expect(screen.getByText("Pinned")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Start Upper A" }));
    fireEvent.click(screen.getByRole("button", { name: "Edit Upper A" }));
    expect(start).toHaveBeenCalled(); expect(edit).toHaveBeenCalled();
  });
  it("WarmupCooldownSteps checks steps and tracks time left", () => {
    const fn = vi.fn();
    render(<WarmupCooldownSteps warmup={[{ id: "a", label: "Arm circles", seconds: 60 }]} cooldown={[{ id: "b", label: "Hamstring stretch", seconds: 90 }]} onCheckedChange={fn} />);
    expect(screen.getByText("0 of 2 done")).toBeTruthy();
    expect(screen.getByText("2 min 30 s left")).toBeTruthy();
    fireEvent.click(screen.getByLabelText(/Arm circles/));
    expect(fn).toHaveBeenCalledWith(["a"]);
    expect(screen.getByText("1 of 2 done")).toBeTruthy();
    expect(screen.getByText("1 min 30 s left")).toBeTruthy();
  });
});
