import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { WorkoutSetLoggerRow } from "../src/components/workout-set-logger-row";
import { RestTimerRing } from "../src/components/rest-timer-ring";
import { ExerciseCard } from "../src/components/exercise-card";
import { WeeklyVolumeBar } from "../src/components/weekly-volume-bar";
import { PersonalRecordBadge } from "../src/components/personal-record-badge";
import { RoutineBuilderRow } from "../src/components/routine-builder-row";
import { BodyMeasurementTrendCard } from "../src/components/body-measurement-trend-card";
import { CalorieMacroSplit } from "../src/components/calorie-macro-split";
import { WorkoutCalendarStreak } from "../src/components/workout-calendar-streak";
import { PlateCalculator } from "../src/components/plate-calculator";
import { CoachFeedbackBubble } from "../src/components/coach-feedback-bubble";
import { ProgramWeekOverview } from "../src/components/program-week-overview";

describe("WorkoutSetLoggerRow", () => {
  it("edits weight and reps and marks the set done", () => {
    const onWeightChange = vi.fn();
    const onToggleDone = vi.fn();
    render(<WorkoutSetLoggerRow setNumber={2} weight="60" reps="8" onWeightChange={onWeightChange} onToggleDone={onToggleDone} />);
    fireEvent.change(screen.getByLabelText("Set 2 weight"), { target: { value: "62.5" } });
    expect(onWeightChange).toHaveBeenCalledWith("62.5");
    fireEvent.click(screen.getByRole("checkbox", { name: "Mark set 2 done" }));
    expect(onToggleDone).toHaveBeenCalledWith(true);
  });
});

describe("RestTimerRing", () => {
  it("shows mm:ss and skips", () => {
    const onSkip = vi.fn();
    render(<RestTimerRing secondsLeft={75} totalSeconds={90} onSkip={onSkip} />);
    expect(screen.getByRole("timer", { name: /Rest 1:15 remaining/ })).toBeInTheDocument();
    expect(screen.getByText("1:15")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Skip rest" }));
    expect(onSkip).toHaveBeenCalledOnce();
  });
});

describe("ExerciseCard", () => {
  it("renders muscle tags and fires onSelect", () => {
    const onSelect = vi.fn();
    render(<ExerciseCard name="Bench Press" muscles={["Chest", "Triceps"]} prescription="4 sets x 8 reps" onSelect={onSelect} />);
    expect(screen.getByText("Chest")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Bench Press/ }));
    expect(onSelect).toHaveBeenCalledOnce();
  });
});

describe("WeeklyVolumeBar", () => {
  it("sums the week and labels the bars", () => {
    render(<WeeklyVolumeBar unit="kg" days={[{ label: "Mon", volume: 4000 }, { label: "Wed", volume: 6000 }, { label: "Fri", volume: 0 }]} />);
    expect(screen.getByText("10,000 kg")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: /Mon 4000/ })).toBeInTheDocument();
  });
});

describe("PersonalRecordBadge", () => {
  it("shows the lift, new value and previous best", () => {
    render(<PersonalRecordBadge lift="Deadlift" value="180 kg" previousBest="175 kg" when="Today" />);
    expect(screen.getByText(/Deadlift/)).toBeInTheDocument();
    expect(screen.getByText("180 kg")).toBeInTheDocument();
    expect(screen.getByText(/was 175 kg/)).toBeInTheDocument();
  });
});

describe("RoutineBuilderRow", () => {
  it("reorders and removes", () => {
    const onMoveUp = vi.fn();
    const onRemove = vi.fn();
    render(<RoutineBuilderRow name="Squat" prescription="3 x 10" rest="90 s" onMoveUp={onMoveUp} onRemove={onRemove} />);
    fireEvent.click(screen.getByRole("button", { name: "Move Squat up" }));
    expect(onMoveUp).toHaveBeenCalledOnce();
    fireEvent.click(screen.getByRole("button", { name: "Remove Squat" }));
    expect(onRemove).toHaveBeenCalledOnce();
  });
});

describe("BodyMeasurementTrendCard", () => {
  it("shows current value, change and trend", () => {
    render(<BodyMeasurementTrendCard metric="Body weight" current="78.4 kg" change="-1.2 kg" values={[80, 79.5, 79, 78.4]} />);
    expect(screen.getByText("78.4 kg")).toBeInTheDocument();
    expect(screen.getByText("-1.2 kg")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Body weight trend" })).toBeInTheDocument();
  });
});

describe("CalorieMacroSplit", () => {
  it("shows calories and macro grams", () => {
    render(<CalorieMacroSplit calories={2200} targetCalories={2500} macros={[{ label: "Protein", grams: 150 }, { label: "Carbs", grams: 220 }, { label: "Fat", grams: 70 }]} />);
    expect(screen.getByText("2,200 kcal")).toBeInTheDocument();
    expect(screen.getByText(/2,500 target/)).toBeInTheDocument();
    expect(screen.getByRole("img", { name: /Protein 150 g/ })).toBeInTheDocument();
  });
});

describe("WorkoutCalendarStreak", () => {
  it("marks workout days and shows the streak", () => {
    render(<WorkoutCalendarStreak month={new Date(2026, 10, 1)} workoutDays={["2026-11-03", "2026-11-04"]} streak={2} />);
    expect(screen.getByText("November 2026")).toBeInTheDocument();
    expect(screen.getByText(/day streak/)).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "2 workouts in November" })).toBeInTheDocument();
  });
});

describe("PlateCalculator", () => {
  it("computes plates per side", () => {
    render(<PlateCalculator targetWeight={100} barWeight={20} />);
    expect(screen.getByText("1 x 25 kg")).toBeInTheDocument();
    expect(screen.getByText("1 x 15 kg")).toBeInTheDocument();
    expect(screen.getByText(/on a 20 kg bar/)).toBeInTheDocument();
  });
  it("shows bar only at bar weight", () => {
    render(<PlateCalculator targetWeight={20} barWeight={20} />);
    expect(screen.getByText("Bar only")).toBeInTheDocument();
  });
});

describe("CoachFeedbackBubble", () => {
  it("renders the coach note", () => {
    render(<CoachFeedbackBubble coachName="Priya" message="Great depth on the squats today." when="2 h ago" />);
    expect(screen.getByText("Priya")).toBeInTheDocument();
    expect(screen.getByText(/Great depth/)).toBeInTheDocument();
  });
});

describe("ProgramWeekOverview", () => {
  it("shows done, today and rest days and selects a day", () => {
    const onSelectDay = vi.fn();
    render(
      <ProgramWeekOverview
        title="Week 3"
        days={[
          { label: "Mon", session: "Push", done: true },
          { label: "Tue", session: "Pull", current: true },
          { label: "Wed" },
        ]}
        onSelectDay={onSelectDay}
      />
    );
    expect(screen.getByText("Week 3")).toBeInTheDocument();
    expect(screen.getByText("Rest")).toBeInTheDocument();
    expect(screen.getByText("Pull").closest("li")).toHaveAttribute("aria-current", "date");
    fireEvent.click(screen.getByRole("button", { name: /Mon/ }));
    expect(onSelectDay).toHaveBeenCalledWith(expect.objectContaining({ label: "Mon" }));
  });
});
