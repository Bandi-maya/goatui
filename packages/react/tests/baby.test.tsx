import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { FeedingLogRow } from "../src/components/feeding-log-row";
import { DiaperTallyTile } from "../src/components/diaper-tally-tile";
import { SleepDayBar } from "../src/components/sleep-day-bar";
import { GrowthPercentileChips } from "../src/components/growth-percentile-chips";
import { MilestoneChecklistRow } from "../src/components/milestone-checklist-row";
import { NapTimerCard } from "../src/components/nap-timer-card";
import { TemperatureLogRow } from "../src/components/temperature-log-row";
import { SolidFoodRow } from "../src/components/solid-food-row";
import { CaregiverHandoffCard } from "../src/components/caregiver-handoff-card";
import { RoutineStepRow } from "../src/components/routine-step-row";
import { TeethingSymptomChips } from "../src/components/teething-symptom-chips";
import { BabyDaySummaryTile } from "../src/components/baby-day-summary-tile";

describe("FeedingLogRow", () => {
  it("shows side and amount", () => {
    render(<FeedingLogRow kind="breast" side="left" />);
    expect(screen.getByText(/left side/)).toBeInTheDocument();
  });
});

describe("DiaperTallyTile", () => {
  it("tap adds a diaper", () => {
    const onChange = vi.fn();
    render(<DiaperTallyTile onChange={onChange} />);
    fireEvent.click(screen.getByLabelText(/add wet diaper/i));
    expect(onChange).toHaveBeenCalledWith({ wet: 5, dirty: 2 });
  });
});

describe("SleepDayBar", () => {
  it("totals sleep and labels blocks", () => {
    render(<SleepDayBar blocks={[{ start: 0, end: 360 }, { start: 720, end: 840 }]} />);
    expect(screen.getByText("8h 0m total")).toBeInTheDocument();
    expect(screen.getByRole("img")).toHaveAttribute("aria-label", expect.stringContaining("12:00 AM to 6:00 AM"));
  });
});

describe("GrowthPercentileChips", () => {
  it("renders percentiles", () => {
    render(<GrowthPercentileChips />);
    expect(screen.getByText("P62")).toBeInTheDocument();
    expect(screen.getByText("8.4 kg")).toBeInTheDocument();
  });
});

describe("MilestoneChecklistRow", () => {
  it("toggles achieved", () => {
    const onToggle = vi.fn();
    render(<MilestoneChecklistRow title="Pulls to stand" onToggle={onToggle} />);
    fireEvent.click(screen.getByRole("checkbox"));
    expect(onToggle).toHaveBeenCalledWith(true);
  });
});

describe("NapTimerCard", () => {
  it("past-usual warning and wake action", () => {
    const onWake = vi.fn();
    render(<NapTimerCard elapsedMin={90} averageNapMin={75} onWake={onWake} />);
    expect(screen.getByText(/15m past the usual nap/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /baby woke up/i }));
    expect(onWake).toHaveBeenCalled();
  });
});

describe("TemperatureLogRow", () => {
  it("fever tone", () => {
    render(<TemperatureLogRow tempC={38.4} />);
    expect(screen.getByText("Fever")).toBeInTheDocument();
    expect(screen.getByText("38.4°C")).toBeInTheDocument();
  });
});

describe("SolidFoodRow", () => {
  it("reaction chip and trial day", () => {
    render(<SolidFoodRow food="Avocado" day={2} reaction="loved" />);
    expect(screen.getByText("Loved it")).toBeInTheDocument();
    expect(screen.getByText("Day 2 of 3")).toBeInTheDocument();
  });
});

describe("CaregiverHandoffCard", () => {
  it("last-events summary and note", () => {
    render(<CaregiverHandoffCard lastFed="9:30 AM" />);
    expect(screen.getByText("Last fed")).toBeInTheDocument();
    expect(screen.getByText(/white noise machine/)).toBeInTheDocument();
  });
});

describe("RoutineStepRow", () => {
  it("mark done", () => {
    const onToggle = vi.fn();
    render(<RoutineStepRow title="Bath" onToggle={onToggle} />);
    fireEvent.click(screen.getByRole("button", { name: "Mark done" }));
    expect(onToggle).toHaveBeenCalledWith(true);
  });
});

describe("TeethingSymptomChips", () => {
  it("multi-select toggles", () => {
    const onChange = vi.fn();
    render(<TeethingSymptomChips onChange={onChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Fussy" }));
    expect(onChange).toHaveBeenCalledWith(["Drooling", "Fussy"]);
  });
});

describe("BabyDaySummaryTile", () => {
  it("totals render", () => {
    render(<BabyDaySummaryTile />);
    expect(screen.getByText("720 ml")).toBeInTheDocument();
    expect(screen.getByText("13.5h")).toBeInTheDocument();
  });
});
