import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ScaleOfDayCard, PieceProgressRowHx as PieceProgressRow, PracticeTimerRow, ChordDiagramTile, RecitalCountdownChip, TeacherFeedbackRow, SheetPageThumbTile, LoopRangeRow, DailyGoalMinutesRing, WarmupChecklistRow, TempoGoalRow, MistakeTallyTile } from "../src";

describe("ScaleOfDayCard", () => {
  it("lists notes and practices", () => {
    const f = vi.fn();
    render(<ScaleOfDayCard scale="D major" notes={["D", "E", "F#"]} tempo={72} onPractice={f} />);
    expect(screen.getByRole("list", { name: "D major notes" }).children).toHaveLength(3);
    expect(screen.getByText("Start at 72 BPM")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Practice D major" }));
    expect(f).toHaveBeenCalled();
  });
});
describe("PieceProgressRow", () => {
  it("writes measures and clamps", () => {
    const { rerender } = render(<PieceProgressRow piece="Gymnopedie 1" measuresDone={24} measuresTotal={64} />);
    expect(screen.getByText("24 of 64 measures")).toBeInTheDocument();
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "24");
    rerender(<PieceProgressRow piece="x" measuresDone={90} measuresTotal={64} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "64");
  });
});
describe("PracticeTimerRow", () => {
  it("formats the clock and toggles", () => {
    const f = vi.fn();
    const { rerender } = render(<PracticeTimerRow focus="Scales" seconds={125} running={false} onToggle={f} />);
    expect(screen.getByRole("timer")).toHaveTextContent("2:05");
    expect(screen.getByText("Paused")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Start practice" }));
    expect(f).toHaveBeenCalled();
    rerender(<PracticeTimerRow focus="Scales" seconds={9} running onToggle={f} />);
    expect(screen.getByRole("button", { name: "Pause practice" })).toBeInTheDocument();
    expect(screen.getByRole("timer")).toHaveTextContent("0:09");
  });
});
describe("ChordDiagramTile", () => {
  it("describes the frets in words", () => {
    render(<ChordDiagramTile chord="G major" frets={[3, 2, 0, 0, 0, 3]} />);
    expect(screen.getByRole("img", { name: "G major chord: fret 3, fret 2, open, open, open, fret 3" })).toBeInTheDocument();
  });
  it("marks muted strings", () => {
    render(<ChordDiagramTile chord="D major" frets={[-1, -1, 0, 2, 3, 2]} />);
    expect(screen.getByRole("img").getAttribute("aria-label")).toContain("muted, muted, open");
  });
});
describe("RecitalCountdownChip", () => {
  it("says days in words", () => {
    const { rerender } = render(<RecitalCountdownChip daysLeft={12} />);
    expect(screen.getByRole("status")).toHaveTextContent("Recital in 12 days");
    rerender(<RecitalCountdownChip daysLeft={1} />);
    expect(screen.getByRole("status")).toHaveTextContent("Recital in 1 day");
    rerender(<RecitalCountdownChip daysLeft={0} />);
    expect(screen.getByRole("status")).toHaveTextContent("Recital today");
    rerender(<RecitalCountdownChip daysLeft={-2} />);
    expect(screen.getByRole("status")).toHaveTextContent("Recital done");
  });
});
describe("TeacherFeedbackRow", () => {
  it("shows New and marks read", () => {
    const f = vi.fn();
    const { rerender } = render(<TeacherFeedbackRow teacher="Ms. Rao" note="Watch the left hand." date="Mar 3" onMarkRead={f} />);
    expect(screen.getByText("New")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Mark feedback from Ms. Rao as read" }));
    expect(f).toHaveBeenCalled();
    rerender(<TeacherFeedbackRow teacher="Ms. Rao" note="Watch the left hand." read onMarkRead={f} />);
    expect(screen.getByText("Read")).toBeInTheDocument();
    expect(screen.queryByRole("button")).toBeNull();
  });
});
describe("SheetPageThumbTile", () => {
  it("opens and marks the current page", () => {
    const f = vi.fn();
    render(<SheetPageThumbTile page={2} total={5} current onOpen={f} />);
    const b = screen.getByRole("button", { name: "Open page 2" });
    expect(b).toHaveAttribute("aria-current", "page");
    expect(screen.getByText("Page 2 of 5 \u00b7 Current")).toBeInTheDocument();
    fireEvent.click(b);
    expect(f).toHaveBeenCalled();
  });
  it("shows the image when given", () => {
    render(<SheetPageThumbTile page={1} src="a.png" />);
    expect(screen.getByAltText("Page 1")).toBeInTheDocument();
    expect(screen.queryByRole("button")).toBeNull();
  });
});
describe("LoopRangeRow", () => {
  it("widens and narrows within bounds", () => {
    const f = vi.fn();
    render(<LoopRangeRow start={12} end={16} totalBars={32} onRangeChange={f} />);
    expect(screen.getByText("Loop bars 12 to 16")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Widen loop" }));
    expect(f).toHaveBeenCalledWith(11, 17);
    fireEvent.click(screen.getByRole("button", { name: "Narrow loop" }));
    expect(f).toHaveBeenCalledWith(13, 16);
  });
  it("disables at the limits", () => {
    render(<LoopRangeRow start={1} end={1} totalBars={1} onRangeChange={() => {}} />);
    expect(screen.getByRole("button", { name: "Widen loop" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Narrow loop" })).toBeDisabled();
  });
});
describe("DailyGoalMinutesRing", () => {
  it("writes minutes and goal state", () => {
    const { rerender } = render(<DailyGoalMinutesRing minutes={20} goal={30} />);
    expect(screen.getByText("20 / 30 min")).toBeInTheDocument();
    expect(screen.getByText("10 min to go")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "20 of 30 minutes" })).toBeInTheDocument();
    rerender(<DailyGoalMinutesRing minutes={35} goal={30} />);
    expect(screen.getByText("Goal met")).toBeInTheDocument();
  });
});
describe("WarmupChecklistRow", () => {
  it("toggles and writes state", () => {
    const f = vi.fn();
    render(<WarmupChecklistRow exercise="Long tones" minutes={5} done={false} onDoneChange={f} />);
    expect(screen.getByText("To do")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("checkbox", { name: "Long tones, done" }));
    expect(f).toHaveBeenCalledWith(true);
  });
});
describe("TempoGoalRow", () => {
  it("shows the gap or the goal", () => {
    const { rerender } = render(<TempoGoalRow piece="Etude 3" current={84} goal={120} />);
    expect(screen.getByText("84 of 120 BPM")).toBeInTheDocument();
    expect(screen.getByText("36 BPM to go")).toBeInTheDocument();
    rerender(<TempoGoalRow piece="Etude 3" current={120} goal={120} />);
    expect(screen.getByText("Goal tempo reached")).toBeInTheDocument();
  });
});
describe("MistakeTallyTile", () => {
  it("logs and undoes slips", () => {
    const a = vi.fn(); const u = vi.fn();
    const { rerender } = render(<MistakeTallyTile count={0} onAdd={a} onUndo={u} />);
    expect(screen.getByText("0 slips")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Undo last slip" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Log a slip" }));
    expect(a).toHaveBeenCalled();
    rerender(<MistakeTallyTile count={1} onAdd={a} onUndo={u} />);
    expect(screen.getByText("1 slip")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Undo last slip" }));
    expect(u).toHaveBeenCalled();
  });
});
