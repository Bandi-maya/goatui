import * as React from "react";
import { describe, expect, it, vi, afterEach } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { HabitChainRow } from "../src/components/habit-chain-row";
import { MoodWordPicker } from "../src/components/mood-word-picker";
import { JournalPromptCard } from "../src/components/journal-prompt-card";
import { GoodThingsEntry } from "../src/components/good-things-entry";
import { MoodWeekStrip } from "../src/components/mood-week-strip";
import { HabitStackChecklist } from "../src/components/habit-stack-checklist";
import { CravingLogRow } from "../src/components/craving-log-row";
import { ReflectionRatingSlider } from "../src/components/reflection-rating-slider";
import { TriggerChipGroup } from "../src/components/trigger-chip-group";
import { DailyIntentionCard } from "../src/components/daily-intention-card";
import { UrgeSurfTimer } from "../src/components/urge-surf-timer";
import { MilestoneBadgeRow } from "../src/components/milestone-badge-row";

afterEach(() => { vi.useRealTimers(); });

describe("journal family", () => {
  it("HabitChainRow counts the streak, skips an open today and marks it", () => {
    const mark = vi.fn();
    render(<HabitChainRow habit="Read" days={[false, true, true, true, false]} best={9} onMarkToday={mark} />);
    expect(screen.getByText("3")).toBeTruthy();
    expect(screen.getByText(/Best 9 days/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Mark today" }));
    expect(mark).toHaveBeenCalled();
  });
  it("MoodWordPicker picks a level and says it in words", () => {
    const pick = vi.fn();
    render(<MoodWordPicker onValueChange={pick} />);
    expect(screen.getByText("Nothing chosen yet.")).toBeTruthy();
    fireEvent.click(screen.getByLabelText("Good"));
    expect(pick).toHaveBeenCalledWith(4);
    expect(screen.getByText("Logged as good, 4 of 5.")).toBeTruthy();
  });
  it("JournalPromptCard counts words, cycles prompts and saves", () => {
    const save = vi.fn();
    render(<JournalPromptCard prompts={["One?", "Two?"]} onSave={save} />);
    const btn = screen.getByRole("button", { name: "Save entry" }) as HTMLButtonElement;
    expect(btn.disabled).toBe(true);
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "a calm day" } });
    expect(screen.getByText("3 words")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Another prompt" }));
    expect(screen.getByText("Two?")).toBeTruthy();
    fireEvent.click(btn);
    expect(save).toHaveBeenCalledWith("a calm day", "Two?");
  });
  it("GoodThingsEntry reports lines written", () => {
    const on = vi.fn();
    render(<GoodThingsEntry onValuesChange={on} />);
    expect(screen.getByText("0 of 3 written.")).toBeTruthy();
    fireEvent.change(screen.getAllByRole("textbox")[1], { target: { value: "Sun" } });
    expect(screen.getByText("1 of 3 written.")).toBeTruthy();
    expect(on).toHaveBeenCalledWith(["", "Sun", ""]);
  });
  it("MoodWeekStrip averages and compares with last week", () => {
    render(<MoodWeekStrip previousAverage={3} days={[{ label: "M", mood: 4 }, { label: "T", mood: 2 }, { label: "W" }, { label: "T", mood: 5 }]} />);
    expect(screen.getByText("3.7")).toBeTruthy();
    expect(screen.getByText("Up 0.7 on last week.")).toBeTruthy();
    expect(screen.getByLabelText("W: no entry")).toBeTruthy();
  });
  it("HabitStackChecklist marks Next and toggles", () => {
    const tog = vi.fn();
    render(<HabitStackChecklist cue="After coffee" onHabitToggle={tog} habits={[{ id: "a", label: "Stretch", done: true }, { id: "b", label: "Journal" }]} />);
    expect(screen.getByText("1 of 2 done")).toBeTruthy();
    expect(screen.getByText("Next")).toBeTruthy();
    fireEvent.click(screen.getByRole("checkbox", { name: /Journal/ }));
    expect(tog).toHaveBeenCalledWith("b", true);
    expect(screen.getByText("Stack complete")).toBeTruthy();
  });
  it("CravingLogRow shows the outcome, strength and removes", () => {
    const rm = vi.fn();
    render(<ul><CravingLogRow craving="Sweets" time="21:40" intensity={7} outcome="resisted" onRemove={rm} /></ul>);
    expect(screen.getByText("Resisted")).toBeTruthy();
    expect(screen.getByLabelText("Strength 7 of 10")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Remove craving at 21:40" }));
    expect(rm).toHaveBeenCalled();
  });
  it("ReflectionRatingSlider reports the value", () => {
    const ch = vi.fn();
    render(<ReflectionRatingSlider label="Did today matter?" defaultValue={5} onValueChange={ch} />);
    fireEvent.change(screen.getByRole("slider"), { target: { value: "8" } });
    expect(ch).toHaveBeenCalledWith(8);
    expect(screen.getByText("Not at all")).toBeTruthy();
  });
  it("TriggerChipGroup toggles several chips", () => {
    const ch = vi.fn();
    render(<TriggerChipGroup onSelectedChange={ch} triggers={[{ id: "s", label: "Stress", count: 4 }, { id: "t", label: "Tired" }]} />);
    fireEvent.click(screen.getByRole("button", { name: /Stress/ }));
    fireEvent.click(screen.getByRole("button", { name: /Tired/ }));
    expect(ch).toHaveBeenLastCalledWith(["s", "t"]);
    expect(screen.getByText("2 chosen.")).toBeTruthy();
    expect(screen.getByRole("button", { name: /Stress/ }).getAttribute("aria-pressed")).toBe("true");
  });
  it("DailyIntentionCard sets, then marks kept", () => {
    const set = vi.fn(), kept = vi.fn();
    render(<DailyIntentionCard date="Mon" onIntentionChange={set} onKeptChange={kept} />);
    fireEvent.change(screen.getByLabelText("Today I will"), { target: { value: "walk" } });
    fireEvent.click(screen.getByRole("button", { name: "Set intention" }));
    expect(set).toHaveBeenCalledWith("walk");
    fireEvent.click(screen.getByLabelText("Mark as kept"));
    expect(kept).toHaveBeenCalledWith(true);
    expect(screen.getByText("Kept it")).toBeTruthy();
  });
  it("UrgeSurfTimer counts down through stages and finishes", () => {
    vi.useFakeTimers();
    const fin = vi.fn();
    render(<UrgeSurfTimer seconds={4} onFinish={fin} />);
    fireEvent.click(screen.getByRole("button", { name: "Start wait" }));
    act(() => { vi.advanceTimersByTime(2000); });
    expect(screen.getByRole("timer").textContent).toBe("0:02");
    act(() => { vi.advanceTimersByTime(2000); });
    expect(fin).toHaveBeenCalledTimes(1);
    expect(screen.getByText(/The urge passed/)).toBeTruthy();
  });
  it("MilestoneBadgeRow marks earned, next and locked", () => {
    render(<MilestoneBadgeRow days={10} />);
    expect(screen.getAllByText("Earned").length).toBe(2);
    expect(screen.getByText("20 to go")).toBeTruthy();
    expect(screen.getByText("Locked")).toBeTruthy();
  });
});
