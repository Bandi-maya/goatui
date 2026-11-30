import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { PracticeTimerTile } from "../src/components/practice-timer-tile";
import { PieceProgressRow } from "../src/components/piece-progress-row";
import { TempoChip } from "../src/components/tempo-chip";
import { WeeklyScaleRow } from "../src/components/weekly-scale-row";
import { TeacherNoteRow } from "../src/components/teacher-note-row";
import { RecitalCountdownTile } from "../src/components/recital-countdown-tile";
import { InstrumentCareRow } from "../src/components/instrument-care-row";
import { SightReadingScoreRow } from "../src/components/sight-reading-score-row";
import { PracticeStreakStrip } from "../src/components/practice-streak-strip";
import { LessonAssignmentRow } from "../src/components/lesson-assignment-row";
import { TakeCompareRow } from "../src/components/take-compare-row";
import { RepertoireRow } from "../src/components/repertoire-row";

describe("practice family", () => {
  it("PracticeTimerTile shows time and state, and the button follows the state", () => {
    const fn = vi.fn();
    const { rerender } = render(<PracticeTimerTile elapsed={0} goalMinutes={30} running={false} onToggle={fn} />);
    expect(screen.getByText("Ready")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Start" }));
    expect(fn).toHaveBeenCalledTimes(1);
    rerender(<PracticeTimerTile elapsed={754} goalMinutes={30} running onToggle={fn} />);
    expect(screen.getByText("12:34")).toBeTruthy();
    expect(screen.getByText("Practising")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Pause" })).toBeTruthy();
    rerender(<PracticeTimerTile elapsed={754} goalMinutes={30} running={false} />);
    expect(screen.getByText("Paused")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Resume" })).toBeTruthy();
    rerender(<PracticeTimerTile elapsed={1800} goalMinutes={30} running />);
    expect(screen.getByText("Goal reached")).toBeTruthy();
  });
  it("PieceProgressRow counts solid sections and lists the rest", () => {
    const { rerender } = render(<PieceProgressRow piece="Clair de Lune" composer="Debussy" sections={[{ label: "Bars 1 to 8", level: "solid" }, { label: "Coda", level: "new" }]} />);
    expect(screen.getByText("1 of 2 sections solid")).toBeTruthy();
    expect(screen.getByText("Coda: New")).toBeTruthy();
    expect(screen.getByLabelText("Bars 1 to 8: Solid")).toBeTruthy();
    rerender(<PieceProgressRow piece="x" composer="y" sections={[{ label: "A", level: "solid" }]} />);
    expect(screen.getByText("Every section solid")).toBeTruthy();
  });
  it("TempoChip steps the tempo, names it and stops at its limits", () => {
    const fn = vi.fn();
    render(<TempoChip defaultBpm={104} max={108} onBpmChange={fn} />);
    expect(screen.getByText("Andante")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Faster" }));
    expect(screen.getByText("Moderato")).toBeTruthy();
    expect(fn).toHaveBeenCalledWith(108);
    expect((screen.getByRole("button", { name: "Faster" }) as HTMLButtonElement).disabled).toBe(true);
  });
  it("WeeklyScaleRow toggles days and counts them", () => {
    const fn = vi.fn();
    render(<WeeklyScaleRow scale="D major" goalBpm={92} onDaysChange={fn} />);
    expect(screen.getByText("Not played yet this week")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Monday" }));
    fireEvent.click(screen.getByRole("button", { name: "Friday" }));
    expect(screen.getByText("Played on 2 of 7 days")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Monday" }).getAttribute("aria-pressed")).toBe("true");
    expect(fn).toHaveBeenLastCalledWith([true, false, false, false, true, false, false]);
  });
  it("TeacherNoteRow words each note and toggles read", () => {
    const fn = vi.fn();
    render(<TeacherNoteRow teacher="Ms Aoki" date="Tue 5 Mar" items={[{ kind: "keep", text: "Even left hand" }, { kind: "fix", text: "Count rests" }]} onReadChange={fn} />);
    expect(screen.getByText("New")).toBeTruthy();
    expect(screen.getByText("Keep doing")).toBeTruthy();
    expect(screen.getByText("Work on")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Mark as read" }));
    expect(screen.queryByText("New")).toBeNull();
    expect(screen.getByRole("button", { name: "Read, mark as unread" }).getAttribute("aria-pressed")).toBe("true");
    expect(fn).toHaveBeenCalledWith(true);
  });
  it("RecitalCountdownTile words the stage and counts ready pieces", () => {
    const { rerender } = render(<RecitalCountdownTile event="Spring recital" when="Sat" daysLeft={36} ready={2} pieces={4} />);
    expect(screen.getByText("2 of 4 pieces performance ready")).toBeTruthy();
    expect(screen.queryByText("Final week")).toBeNull();
    rerender(<RecitalCountdownTile event="Spring recital" when="Sat" daysLeft={5} ready={3} pieces={4} />);
    expect(screen.getByText("Final week")).toBeTruthy();
    rerender(<RecitalCountdownTile event="Spring recital" when="Sat" daysLeft={0} ready={4} pieces={4} />);
    expect(screen.getByText("Today")).toBeTruthy();
  });
  it("InstrumentCareRow words overdue, today and upcoming and fires Mark done", () => {
    const fn = vi.fn();
    const { rerender } = render(<InstrumentCareRow task="Change strings" instrument="Guitar" dueIn={-3} lastDone="4 months ago" onDone={fn} />);
    expect(screen.getByText("Overdue by 3 days")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Mark done" }));
    expect(fn).toHaveBeenCalledTimes(1);
    rerender(<InstrumentCareRow task="x" instrument="y" dueIn={0} lastDone="z" />);
    expect(screen.getByText("Due today")).toBeTruthy();
    rerender(<InstrumentCareRow task="x" instrument="y" dueIn={1} lastDone="z" />);
    expect(screen.getByText("Due in 1 day")).toBeTruthy();
  });
  it("SightReadingScoreRow words the target and the change", () => {
    const { rerender } = render(<SightReadingScoreRow exercise="Sheet 4" score={78} previous={72} />);
    expect(screen.getByText("2 points to the 80% target")).toBeTruthy();
    expect(screen.getByText("Up 6 points")).toBeTruthy();
    rerender(<SightReadingScoreRow exercise="Sheet 5" score={86} previous={89} />);
    expect(screen.getByText("Target 80% met")).toBeTruthy();
    expect(screen.getByText("Down 3 points")).toBeTruthy();
    rerender(<SightReadingScoreRow exercise="Sheet 5" score={86} previous={86} />);
    expect(screen.getByText("Same as last time")).toBeTruthy();
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("86");
  });
  it("PracticeStreakStrip names the streak and which days met the goal", () => {
    const d = [{ label: "M", minutes: 25 }, { label: "T", minutes: 0 }];
    const { rerender } = render(<PracticeStreakStrip days={d} goal={20} streak={3} />);
    expect(screen.getByText("3 day streak")).toBeTruthy();
    expect(screen.getByLabelText("M: 25 minutes, goal met")).toBeTruthy();
    expect(screen.getByLabelText("T: 0 minutes")).toBeTruthy();
    rerender(<PracticeStreakStrip days={d} goal={20} streak={0} />);
    expect(screen.getByText("No streak yet")).toBeTruthy();
  });
  it("LessonAssignmentRow counts clean runs, stops at the target and says Done", () => {
    const fn = vi.fn();
    render(<LessonAssignmentRow task="Bars 22 to 28" setBy="Ms Aoki" due="Tue" target={2} onRunsChange={fn} />);
    expect((screen.getByRole("button", { name: "One fewer clean run" }) as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "One more clean run" }));
    expect(screen.getByText("1 of 2 clean runs")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "One more clean run" }));
    expect(screen.getByText("Done")).toBeTruthy();
    expect(fn).toHaveBeenLastCalledWith(2);
    expect((screen.getByRole("button", { name: "One more clean run" }) as HTMLButtonElement).disabled).toBe(true);
  });
  it("TakeCompareRow picks one take and flags the higher rated", () => {
    const fn = vi.fn();
    const t = [{ id: "a", label: "Take 1", when: "Mon", length: "3:42", rating: 3 }, { id: "b", label: "Take 2", when: "Wed", length: "3:35", rating: 4 }] as const;
    render(<TakeCompareRow takes={t} onValueChange={fn} />);
    expect(screen.getAllByText("Higher rated").length).toBe(1);
    expect(screen.getByText("Rated 4 of 5")).toBeTruthy();
    fireEvent.click(screen.getByRole("radio", { name: /Take 1/ }));
    expect(screen.getByText("Keeping this one")).toBeTruthy();
    expect(fn).toHaveBeenCalledWith("a");
  });
  it("RepertoireRow words the level and shows From memory", () => {
    const { rerender } = render(<RepertoireRow piece="Gymnopedie" composer="Satie" level="ready" memorised lastPlayed="3 days ago" />);
    expect(screen.getByText("Performance ready")).toBeTruthy();
    expect(screen.getByText("From memory")).toBeTruthy();
    rerender(<RepertoireRow piece="Gymnopedie" composer="Satie" level="learning" lastPlayed="today" />);
    expect(screen.getByText("Learning")).toBeTruthy();
    expect(screen.queryByText("From memory")).toBeNull();
  });
  it("forwards refs and className", () => {
    const r = React.createRef<HTMLDivElement>();
    render(<RepertoireRow ref={r} piece="x" composer="y" level="learning" lastPlayed="z" className="zz" />);
    expect(r.current?.className).toContain("zz");
  });
});
