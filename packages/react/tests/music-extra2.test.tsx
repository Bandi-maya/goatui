import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { PracticeTimerCard } from "../src/components/practice-timer-card";
import { MetronomeTempoRow } from "../src/components/metronome-tempo-row";
import { ScaleChordPicker } from "../src/components/scale-chord-picker";
import { RepertoireProgressRow } from "../src/components/repertoire-progress-row";
import { LessonRecapCard } from "../src/components/lesson-recap-card";
import { TunerNeedleTile } from "../src/components/tuner-needle-tile";
import { RecordingTakeRow } from "../src/components/recording-take-row";
import { SheetPageThumb } from "../src/components/sheet-page-thumb";
import { TempoLadder } from "../src/components/tempo-ladder";
import { TeacherAssignmentRow } from "../src/components/teacher-assignment-row";
import { PracticeFocusSplit } from "../src/components/practice-focus-split";
import { RecitalProgramRow } from "../src/components/recital-program-row";


describe("PracticeTimerCard", () => {
  it("start button fires onRunningChange", () => {
    const onRunningChange = vi.fn();
    render(<PracticeTimerCard piece="Etude" onRunningChange={onRunningChange} />);
    fireEvent.click(screen.getByRole("button", { name: /start practice/i }));
    expect(onRunningChange).toHaveBeenCalledWith(true);
  });
});

describe("MetronomeTempoRow", () => {
  it("slider and steppers change BPM", () => {
    const onChange = vi.fn();
    render(<MetronomeTempoRow defaultValue={96} onChange={onChange} />);
    fireEvent.change(screen.getByLabelText(/tempo in bpm/i), { target: { value: "120" } });
    expect(onChange).toHaveBeenCalledWith(120);
    fireEvent.click(screen.getByLabelText(/speed up/i));
    fireEvent.click(screen.getByLabelText(/slow down/i));
  });
});

describe("ScaleChordPicker", () => {
  it("single-selects a chip", () => {
    const onChange = vi.fn();
    render(<ScaleChordPicker onChange={onChange} />);
    fireEvent.click(screen.getByRole("radio", { name: "Blues" }));
    expect(onChange).toHaveBeenCalledWith("Blues");
  });
});

describe("RepertoireProgressRow", () => {
  it("renders stage and mastery bar", () => {
    render(<RepertoireProgressRow piece="Clair de lune" stage="polishing" progress={72} />);
    expect(screen.getByText("Polishing")).toBeInTheDocument();
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "72");
  });
});

describe("LessonRecapCard", () => {
  it("renders teacher, summary and homework", () => {
    render(<LessonRecapCard teacher="Maria Lopez" homework={["Scales at 80 BPM"]} />);
    expect(screen.getByText("Maria Lopez")).toBeInTheDocument();
    expect(screen.getByText("Scales at 80 BPM")).toBeInTheDocument();
  });
});

describe("TunerNeedleTile", () => {
  it("shows note and in-tune status", () => {
    render(<TunerNeedleTile note="E" cents={2} />);
    expect(screen.getByText("E")).toBeInTheDocument();
    expect(screen.getByText(/in tune/)).toBeInTheDocument();
    expect(screen.getByRole("meter")).toHaveAttribute("aria-valuenow", "2");
  });
});

describe("RecordingTakeRow", () => {
  it("renders waveform bars and play action", () => {
    const onPlay = vi.fn();
    const { container } = render(<RecordingTakeRow take={3} best onPlay={onPlay} />);
    fireEvent.click(screen.getByLabelText(/play take 3/i));
    expect(onPlay).toHaveBeenCalled();
    expect(container.querySelectorAll(".bg-primary\\/70").length).toBeGreaterThan(5);
  });
});

describe("SheetPageThumb", () => {
  it("marks the current page", () => {
    render(<SheetPageThumb page={2} current />);
    expect(screen.getByRole("button")).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("Playing")).toBeInTheDocument();
  });
});

describe("TempoLadder", () => {
  it("names the next tempo step", () => {
    render(<TempoLadder />);
    expect(screen.getByText(/Next step: 96 BPM/)).toBeInTheDocument();
  });
});

describe("TeacherAssignmentRow", () => {
  it("toggles completion", () => {
    const onToggle = vi.fn();
    render(<TeacherAssignmentRow title="Hanons exercise no. 4" onToggle={onToggle} />);
    fireEvent.click(screen.getByRole("checkbox"));
    expect(onToggle).toHaveBeenCalledWith(true);
  });
});

describe("PracticeFocusSplit", () => {
  it("sums total minutes", () => {
    render(<PracticeFocusSplit />);
    expect(screen.getByText("220 min")).toBeInTheDocument();
    expect(screen.getByText("Scales")).toBeInTheDocument();
  });
});

describe("RecitalProgramRow", () => {
  it("marks the piece on stage", () => {
    render(<RecitalProgramRow piece="Sonatina in C" current />);
    expect(screen.getByText("Now on stage")).toBeInTheDocument();
  });
});
