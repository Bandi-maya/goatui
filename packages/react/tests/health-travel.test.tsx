import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { ItineraryDayCard } from "../src/components/itinerary-day-card";
import { PackingChecklist } from "../src/components/packing-checklist";
import { TripBudgetBar } from "../src/components/trip-budget-bar";
import { ForecastStrip } from "../src/components/forecast-strip";
import { StreakBadge } from "../src/components/streak-badge";
import { MoodPicker } from "../src/components/mood-picker";
import { MedicationReminder } from "../src/components/medication-reminder";
import { PackingChecklistWorker } from "../src/components/packing-checklist-worker";
import { TripBudgetBarWorker } from "../src/components/trip-budget-bar-worker";

describe("ItineraryDayCard", () => {
  it("ticks stops off and counts them", () => {
    const onDoneChange = vi.fn();
    render(<ItineraryDayCard day="Day 2" date="12 Dec" onDoneChange={onDoneChange} stops={[{ id: "a", time: "09:00", title: "Temple" }, { id: "b", time: "13:00", title: "Lunch" }]} />);
    expect(screen.getByText(/0 of 2 done/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("checkbox", { name: /Temple/ }));
    expect(onDoneChange).toHaveBeenCalledWith(["a"]);
    expect(screen.getByText(/1 of 2 done/)).toBeInTheDocument();
  });
});



describe("ForecastStrip", () => {
  it("selects a day and describes it", () => {
    const onSelectedChange = vi.fn();
    render(<ForecastStrip onSelectedChange={onSelectedChange} days={[{ label: "Mon", high: 30, low: 22, icon: "S", rain: 10 }, { label: "Tue", high: 27, low: 21, icon: "R", rain: 70 }]} />);
    fireEvent.click(screen.getByRole("button", { name: /Tue, high 27/ }));
    expect(onSelectedChange).toHaveBeenCalledWith(1);
    expect(screen.getByRole("status")).toHaveTextContent("Tue: high 27°, low 21°, 70% chance of rain");
  });
});

describe("StreakBadge", () => {
  it("states the streak and whether today is done", () => {
    const { rerender } = render(<StreakBadge count={7} best={12} />);
    expect(screen.getByRole("status")).toHaveAccessibleName("7 day streak");
    rerender(<StreakBadge count={1} doneToday={false} />);
    expect(screen.getByRole("status")).toHaveAccessibleName("1 day streak, not done today");
  });
});

describe("MoodPicker", () => {
  it("is a radio group with arrow-key selection", () => {
    const onValueChange = vi.fn();
    render(<MoodPicker defaultValue="okay" onValueChange={onValueChange} />);
    const okay = screen.getByRole("radio", { name: /Okay/ });
    expect(okay).toHaveAttribute("aria-checked", "true");
    fireEvent.keyDown(okay, { key: "ArrowRight" });
    expect(onValueChange).toHaveBeenCalledWith("good");
    expect(screen.getByRole("radiogroup")).toHaveAccessibleName("How are you feeling?");
  });
});

describe("MedicationReminder", () => {
  it("marks the next dose and toggles taken", () => {
    const onTakenChange = vi.fn();
    render(<MedicationReminder onTakenChange={onTakenChange} medications={[{ id: "a", name: "Vitamin D", dose: "1 tablet", time: "08:00" }, { id: "b", name: "Iron", dose: "1 tablet", time: "20:00" }]} />);
    expect(screen.getByText(/1 tablet · next/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("switch", { name: "Vitamin D taken" }));
    expect(onTakenChange).toHaveBeenCalledWith(["a"]);
    expect(screen.getAllByText(/next/)).toHaveLength(1);
    expect(screen.getByText("1 of 2 taken")).toBeInTheDocument();
  });
});

describe("restored tests (recovered from worker patches)", () => {
  const PackingChecklist = PackingChecklistWorker;
  const TripBudgetBar = TripBudgetBarWorker;
  it("packs items per group with progress", () => {
    const onPackedChange = vi.fn();
    render(<PackingChecklist onPackedChange={onPackedChange} groups={[{ title: "Clothes", items: [{ id: "s", label: "Shirts" }] }, { title: "Tech", items: [{ id: "c", label: "Charger" }] }]} />);
    fireEvent.click(screen.getByRole("checkbox", { name: "Charger" }));
    expect(onPackedChange).toHaveBeenCalledWith(["c"]);
    expect(screen.getByRole("status")).toHaveTextContent("1 of 2 packed");
    expect(screen.getByRole("meter", { name: "Packed" })).toHaveAttribute("aria-valuenow", "1");
    expect(screen.getByRole("group", { name: "Tech" })).toBeInTheDocument();
  });

  it("shows what is left and what is over", () => {
    const cats = [{ id: "f", label: "Flights", spent: 600 }, { id: "h", label: "Hotels", spent: 300 }];
    const { rerender } = render(<TripBudgetBar budget={1500} categories={cats} format={(n) => `$${n}`} />);
    expect(screen.getByRole("status")).toHaveTextContent("$600 left");
    rerender(<TripBudgetBar budget={800} categories={cats} format={(n) => `$${n}`} />);
    expect(screen.getByRole("status")).toHaveTextContent("$100 over");
    expect(screen.getByRole("img")).toHaveAccessibleName("Spent $900 of $800");
  });
});
