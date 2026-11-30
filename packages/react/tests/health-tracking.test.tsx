import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { SetTracker } from "../src/components/set-tracker";
import { HabitStreakGrid } from "../src/components/habit-streak-grid";
import { SleepStagesBar } from "../src/components/sleep-stages-bar";
import { HeartRateCard } from "../src/components/heart-rate-card";
import { WaterIntakeTracker } from "../src/components/water-intake-tracker";
import { MealLog } from "../src/components/meal-log";
import { HealthActivityRings } from "../src/components/health-activity-rings";

describe("SetTracker", () => {
  it("marks sets up to n and steps back on the last done set", () => {
    const onCompletedChange = vi.fn();
    render(<SetTracker exercises={[{ id: "b", name: "Bench", sets: 3, reps: "8" }]} onCompletedChange={onCompletedChange} />);
    expect(screen.getByRole("status")).toHaveTextContent("0 of 3 sets");
    fireEvent.click(screen.getByRole("button", { name: "Bench set 2" }));
    expect(onCompletedChange).toHaveBeenLastCalledWith({ b: 2 });
    expect(screen.getByRole("button", { name: "Bench set 1" })).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(screen.getByRole("button", { name: "Bench set 2" }));
    expect(onCompletedChange).toHaveBeenLastCalledWith({ b: 1 });
  });
});

describe("HabitStreakGrid", () => {
  it("toggles a cell and counts the trailing streak", () => {
    const onDoneChange = vi.fn();
    render(<HabitStreakGrid habits={[{ id: "r", name: "Read" }]} days={["M", "T", "W"]} defaultDone={{ r: [true, true, false] }} onDoneChange={onDoneChange} />);
    expect(screen.getByText("0d")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Read, W" }));
    expect(onDoneChange).toHaveBeenCalledWith({ r: [true, true, true] });
    expect(screen.getByText("3d")).toBeInTheDocument();
  });
});

describe("SleepStagesBar", () => {
  it("summarises stages and asleep time", () => {
    render(<SleepStagesBar segments={[{ stage: "light", minutes: 200 }, { stage: "deep", minutes: 100 }, { stage: "rem", minutes: 90 }, { stage: "awake", minutes: 30 }]} />);
    expect(screen.getByText("6h 30m asleep")).toBeInTheDocument();
    expect(screen.getByRole("img")).toHaveAccessibleName(/Deep 1h 40m/);
  });
});

describe("HeartRateCard", () => {
  it("shows the bpm and range", () => {
    render(<HeartRateCard bpm={72} samples={[60, 80, 70]} zone="Fat burn" resting={58} />);
    expect(screen.getByRole("status")).toHaveAccessibleName("72 beats per minute");
    expect(screen.getByText("Max 80")).toBeInTheDocument();
    expect(screen.getByText("Fat burn")).toBeInTheDocument();
  });
});

describe("WaterIntakeTracker", () => {
  it("adds, undoes, resets and flags the goal", () => {
    const onIntakeChange = vi.fn();
    render(<WaterIntakeTracker goal={500} amounts={[250]} onIntakeChange={onIntakeChange} />);
    fireEvent.click(screen.getByRole("button", { name: "+250 ml" }));
    fireEvent.click(screen.getByRole("button", { name: "+250 ml" }));
    expect(screen.getByRole("status")).toHaveTextContent("500 / 500 ml · goal met");
    fireEvent.click(screen.getByRole("button", { name: "Undo" }));
    expect(onIntakeChange).toHaveBeenLastCalledWith(250);
    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    expect(screen.getByRole("status")).toHaveTextContent("0 / 500 ml");
    expect(screen.getByRole("meter", { name: "Water intake" })).toHaveAttribute("aria-valuenow", "0");
  });
});

describe("MealLog", () => {
  it("totals calories and flags going over", () => {
    const onAdd = vi.fn();
    render(<MealLog goal={500} onAdd={onAdd} meals={[{ id: "b", name: "Breakfast", items: [{ label: "Oats", kcal: 300 }] }, { id: "l", name: "Lunch", items: [{ label: "Rice", kcal: 350 }] }]} />);
    expect(screen.getByRole("status")).toHaveTextContent("650 / 500 kcal · 150 over");
    fireEvent.click(screen.getByRole("button", { name: "Add to lunch" }));
    expect(onAdd).toHaveBeenCalledWith("l");
  });
});

describe("HealthActivityRings", () => {
  it("describes each ring as a percentage of its goal", () => {
    render(<HealthActivityRings rings={[{ id: "m", label: "Move", value: 300, goal: 600, unit: "kcal" }, { id: "s", label: "Stand", value: 12, goal: 12 }]} />);
    expect(screen.getByRole("img")).toHaveAccessibleName("Activity: Move 50%, Stand 100%");
    expect(screen.getByText("Move")).toBeInTheDocument();
  });
});
