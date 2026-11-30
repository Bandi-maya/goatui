import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { RevisionBlockRow } from "../src/components/revision-block-row";
import { TopicConfidenceChips } from "../src/components/topic-confidence-chips";
import { PastPaperScoreRow } from "../src/components/past-paper-score-row";
import { WeakTopicRow } from "../src/components/weak-topic-row";
import { FormulaSheetCard } from "../src/components/formula-sheet-card";
import { DailyStudyGoalBar } from "../src/components/daily-study-goal-bar";
import { BreakReminderRow } from "../src/components/break-reminder-row";
import { StudyGroupSlotRow } from "../src/components/study-group-slot-row";
import { GradeGapTile } from "../src/components/grade-gap-tile";
import { ExamSeatingRow } from "../src/components/exam-seating-row";
import { MockExamRow } from "../src/components/mock-exam-row";
import { ExamMaterialsRow } from "../src/components/exam-materials-row";

describe("RevisionBlockRow", () => {
  it("toggles done state", () => {
    const onToggle = vi.fn();
    render(<RevisionBlockRow subject="Physics" topic="Rotational mechanics" done={false} onToggle={onToggle} />);
    const box = screen.getByRole("checkbox", { name: /Mark Physics block done/ });
    expect(box.getAttribute("aria-checked")).toBe("false");
    fireEvent.click(box);
    expect(onToggle).toHaveBeenCalledWith(true);
  });
});

describe("TopicConfidenceChips", () => {
  it("cycles low to ok on click", () => {
    const onLevelChange = vi.fn();
    render(<TopicConfidenceChips topics={[{ topic: "Integration by parts", level: "low" }]} onLevelChange={onLevelChange} />);
    fireEvent.click(screen.getByRole("button", { name: /Integration by parts: shaky/ }));
    expect(onLevelChange).toHaveBeenCalledWith("Integration by parts", "ok");
    expect(screen.getByRole("button", { name: /Integration by parts: getting there/ })).toBeTruthy();
  });
});

describe("PastPaperScoreRow", () => {
  it("shows score, grade and trend", () => {
    render(<PastPaperScoreRow paper="Maths Paper 2, 2024" scorePct={68} grade="B" previousPct={61} />);
    expect(screen.getByText(/68%/)).toBeTruthy();
    expect(screen.getByText("B")).toBeTruthy();
    expect(screen.getByText(/up from 61%/)).toBeTruthy();
  });
});

describe("WeakTopicRow", () => {
  it("fires onRevise", () => {
    const onRevise = vi.fn();
    render(<WeakTopicRow topic="Integration by parts" accuracyPct={34} onRevise={onRevise} />);
    fireEvent.click(screen.getByRole("button", { name: /revise now/i }));
    expect(onRevise).toHaveBeenCalledOnce();
  });
});

describe("FormulaSheetCard", () => {
  it("renders topic and formulas", () => {
    render(<FormulaSheetCard topic="Quadratics" items={[{ label: "Sum of roots", formula: "-b / a" }]} />);
    expect(screen.getByText("Quadratics")).toBeTruthy();
    expect(screen.getByText("-b / a")).toBeTruthy();
  });
});

describe("DailyStudyGoalBar", () => {
  it("progressbar reflects minutes", () => {
    render(<DailyStudyGoalBar studiedMinutes={95} goalMinutes={180} />);
    const bar = screen.getByRole("progressbar", { name: /95 of 180 minutes/ });
    expect(bar.getAttribute("aria-valuenow")).toBe("95");
  });
});

describe("BreakReminderRow", () => {
  it("shows next break and fires onSkip", () => {
    const onSkip = vi.fn();
    render(<BreakReminderRow nextBreakIn="in 12 min" onSkip={onSkip} />);
    expect(screen.getByText(/in 12 min/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /skip/i }));
    expect(onSkip).toHaveBeenCalledOnce();
  });
});

describe("StudyGroupSlotRow", () => {
  it("shows spots and fires onJoin", () => {
    const onJoin = vi.fn();
    render(<StudyGroupSlotRow subject="Chemistry" spotsLeft={2} onJoin={onJoin} />);
    fireEvent.click(screen.getByRole("button", { name: /Join · 2 left/ }));
    expect(onJoin).toHaveBeenCalledOnce();
  });
});

describe("GradeGapTile", () => {
  it("shows grades and marks to close", () => {
    render(<GradeGapTile subject="Physics" currentGrade="B" targetGrade="A" pointsNeeded={9} />);
    expect(screen.getByText("B")).toBeTruthy();
    expect(screen.getByText("A")).toBeTruthy();
    expect(screen.getByText(/9 marks to close/)).toBeTruthy();
  });
});

describe("ExamSeatingRow", () => {
  it("renders hall and seat", () => {
    render(<ExamSeatingRow exam="Maths Paper 2" hall="Hall 2" seat="C-14" />);
    expect(screen.getByText("Hall 2")).toBeTruthy();
    expect(screen.getByText(/C-14/)).toBeTruthy();
  });
});

describe("MockExamRow", () => {
  it("registers and locks", () => {
    const onRegister = vi.fn();
    render(<MockExamRow paper="Physics full mock" onRegister={onRegister} />);
    const btn = screen.getByRole("button", { name: /register/i });
    fireEvent.click(btn);
    expect(onRegister).toHaveBeenCalledOnce();
  });
});

describe("ExamMaterialsRow", () => {
  it("lists allowed and banned items", () => {
    render(<ExamMaterialsRow allowed={["Approved calculator"]} banned={["Phone"]} />);
    expect(screen.getByText(/Approved calculator/)).toBeTruthy();
    expect(screen.getByText(/Phone/)).toBeTruthy();
  });
});
