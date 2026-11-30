import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { SetLogger, RestTimer, ExerciseTile, StreakMonthCalendar, GlassCountTracker, SleepStagesBar, MacroRing, MeasurementRow, TargetProgressCard, WeekSummaryStrip, MoodScaleSelector, MeditationSessionCard } from "../src";

describe("wellness family", () => {
  it("SetLogger edits a set and adds one", () => {
    const fn = vi.fn();
    render(<SetLogger exercise="Squat" onSetsChange={fn} sets={[{ id: "a", weight: 60, reps: 8, done: false }]} />);
    fireEvent.change(screen.getByLabelText("Set 1 reps"), { target: { value: "10" } });
    expect(fn).toHaveBeenLastCalledWith([{ id: "a", weight: 60, reps: 10, done: false }]);
    fireEvent.click(screen.getByText("Add set"));
    expect(fn.mock.calls[1][0].length).toBe(2);
  });
  it("RestTimer counts down and finishes once", () => {
    vi.useFakeTimers();
    const fn = vi.fn();
    render(<RestTimer seconds={2} onDone={fn} />);
    for (let i = 0; i < 3; i++) act(() => { vi.advanceTimersByTime(1000); });
    expect(fn).toHaveBeenCalledTimes(1);
    vi.useRealTimers();
  });
  it("ExerciseTile expands steps", () => {
    render(<ExerciseTile name="Row" muscles={["Back"]} steps={["Pull", "Lower"]} />);
    fireEvent.click(screen.getByText("How to"));
    expect(screen.getByText("Pull")).toBeTruthy();
  });
  it("StreakMonthCalendar counts the streak and toggles", () => {
    const fn = vi.fn();
    render(<StreakMonthCalendar year={2026} month={10} done={[26, 27, 28, 29]} today={29} onDayToggle={fn} />);
    expect(screen.getByText(/4 day streak/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "November 3" }));
    expect(fn).toHaveBeenCalledWith(3);
  });
  it("GlassCountTracker fills to a glass and steps back", () => {
    const fn = vi.fn();
    render(<GlassCountTracker goal={8} defaultValue={2} onValueChange={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Glass 5" }));
    expect(fn).toHaveBeenLastCalledWith(5);
    fireEvent.click(screen.getByRole("button", { name: "Glass 5" }));
    expect(fn).toHaveBeenLastCalledWith(4);
  });
  it("SleepStagesBar totals sleep", () => {
    render(<SleepStagesBar segments={[{ stage: "light", minutes: 300 }, { stage: "deep", minutes: 90 }, { stage: "awake", minutes: 30 }]} />);
    expect(screen.getByText(/6h 30m asleep/)).toBeTruthy();
  });
  it("MacroRing computes calories", () => {
    render(<MacroRing protein={100} carbs={200} fat={50} calorieGoal={2000} />);
    expect(screen.getByRole("img").getAttribute("aria-label")).toContain("1650 calories");
  });
  it("MeasurementRow words the change", () => {
    render(<MeasurementRow label="Weight" value={78.4} unit="kg" previous={79.2} target={75} lowerIsBetter />);
    expect(screen.getByText(/-0.8 kg \(better\)/)).toBeTruthy();
  });
  it("TargetProgressCard shows progress and pace", () => {
    render(<TargetProgressCard title="Run" start={0} current={30} target={100} unit="km" daysLeft={7} />);
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("30");
    expect(screen.getByText(/10 km a day/)).toBeTruthy();
  });
  it("WeekSummaryStrip totals minutes", () => {
    render(<WeekSummaryStrip goalMinutes={150} days={[{ label: "M", minutes: 40, workout: true }, { label: "T", minutes: 0 }]} />);
    expect(screen.getByText("40")).toBeTruthy();
    expect(screen.getByText("1 workout")).toBeTruthy();
  });
  it("MoodScaleSelector picks and tags", () => {
    const fn = vi.fn(), tg = vi.fn();
    render(<MoodScaleSelector onValueChange={fn} tags={["Sleep", "Work"]} onTagsChange={tg} />);
    fireEvent.click(screen.getByRole("radio", { name: "Good" }));
    expect(fn).toHaveBeenCalledWith(4);
    fireEvent.click(screen.getByText("Work"));
    expect(tg).toHaveBeenCalledWith(["Work"]);
  });
  it("MeditationSessionCard begins with the chosen length", () => {
    const fn = vi.fn();
    render(<MeditationSessionCard title="Body scan" lengths={[5, 10, 20]} onBegin={fn} />);
    fireEvent.click(screen.getByRole("radio", { name: "10 min" }));
    fireEvent.click(screen.getByText("Begin 10 minute session"));
    expect(fn).toHaveBeenCalledWith(10);
  });
});
