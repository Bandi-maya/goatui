import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { QuizQuestionCard, FlashcardDeck, LessonPathMap, CourseSyllabusCard, CertificateCard, ReadingProgressBar, ExerciseChecklist, GradeSummaryCard, StudyWeekRow, GlossaryPopover, MatchPairsGame, FillBlankSentence, ScoreResultCard, ModuleOutline, TimedQuizBar } from "../src";
import { ReadingProgressBarWorker } from "../src/components/reading-progress-bar-worker";
import { QuizQuestionCardWorker } from "../src/components/quiz-question-card-worker";

describe("education family", () => {
  it("FlashcardDeck flips and rates", () => {
    const fn = vi.fn();
    render(<FlashcardDeck cards={[{ id: "1", front: "Q", back: "A" }]} onRate={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Show answer" }));
    fireEvent.click(screen.getByRole("button", { name: "Knew it" }));
    expect(fn).toHaveBeenCalledWith("1", true);
  });
  it("LessonPathMap selects open lessons only", () => {
    const fn = vi.fn();
    render(<LessonPathMap onLessonSelect={fn} lessons={[{ id: "a", title: "One", state: "done" }, { id: "b", title: "Two", state: "locked" }]} />);
    fireEvent.click(screen.getByText("One"));
    expect(fn).toHaveBeenCalledWith("a");
    fireEvent.click(screen.getByText("Two"));
    expect(fn).toHaveBeenCalledTimes(1);
  });
  it("CourseSyllabusCard totals lessons", () => {
    render(<CourseSyllabusCard title="Algebra" instructor="Ms Rao" modules={[{ id: "m", title: "M1", lessons: 4, minutes: 60 }]} />);
    expect(screen.getByText("Algebra")).toBeTruthy();
  });
  it("CertificateCard shows recipient", () => {
    render(<CertificateCard aria-label="Certificate" recipient="Asha" course="Algebra" issued="Nov 2026" />);
    expect(screen.getByText("Asha")).toBeTruthy();
  });
  it("ExerciseChecklist toggles", () => {
    const fn = vi.fn();
    render(<ExerciseChecklist exercises={[{ id: "x", title: "Drill A" }]} onDoneChange={fn} />);
    fireEvent.click(screen.getByRole("checkbox"));
    expect(fn).toHaveBeenCalledWith(["x"]);
  });
  it("GradeSummaryCard computes weighted letter", () => {
    render(<GradeSummaryCard grades={[{ id: "a", subject: "Math", score: 95 }]} />);
    expect(screen.getByLabelText("Grade A")).toBeTruthy();
  });
  it("StudyWeekRow renders each day", () => {
    render(<StudyWeekRow goalMinutes={30} days={[{ label: "Mon", minutes: 40 }, { label: "Tue", minutes: 0 }]} />);
    expect(screen.getByText("Mon")).toBeTruthy();
  });
  it("GlossaryPopover opens on press", () => {
    render(<GlossaryPopover term="Vector" definition="A quantity with direction" />);
    fireEvent.click(screen.getByText("Vector"));
    expect(screen.getByText("A quantity with direction")).toBeTruthy();
  });
  it("MatchPairsGame completes", () => {
    const fn = vi.fn();
    render(<MatchPairsGame onComplete={fn} pairs={[{ id: "1", left: "Cat", right: "Feline" }]} />);
    fireEvent.click(screen.getByText("Cat"));
    fireEvent.click(screen.getByText("Feline"));
    expect(fn).toHaveBeenCalledWith(0);
  });
  it("FillBlankSentence checks answers", () => {
    const fn = vi.fn();
    render(<FillBlankSentence template="The sky is {{blue}}." onCheck={fn} />);
    fireEvent.change(screen.getByLabelText("Blank 1"), { target: { value: "Blue" } });
    fireEvent.click(screen.getByText("Check"));
    expect(fn).toHaveBeenCalledWith(true);
  });
  it("ScoreResultCard shows percent and retry", () => {
    const fn = vi.fn();
    render(<ScoreResultCard correct={8} total={10} onRetry={fn} />);
    expect(screen.getByText("80%")).toBeTruthy();
    fireEvent.click(screen.getByText("Try again"));
    expect(fn).toHaveBeenCalled();
  });
  it("ModuleOutline selects a lesson", () => {
    const fn = vi.fn();
    render(<ModuleOutline onLessonSelect={fn} modules={[{ id: "m", title: "Intro", lessons: [{ id: "l", title: "Welcome" }] }]} />);
    fireEvent.click(screen.getByText("Welcome"));
    expect(fn).toHaveBeenCalledWith("l");
  });
  it("TimedQuizBar expires once", () => {
    vi.useFakeTimers();
    const fn = vi.fn();
    render(<TimedQuizBar seconds={2} onExpire={fn} />);
    for (let i = 0; i < 3; i++) act(() => { vi.advanceTimersByTime(1000); });
    expect(fn).toHaveBeenCalledTimes(1);
    vi.useRealTimers();
  });
});

describe("restored tests (recovered from worker patches)", () => {
  const ReadingProgressBar = ReadingProgressBarWorker;
  const QuizQuestionCard = QuizQuestionCardWorker;
  it("QuizQuestionCard reports the answer", () => {
    const fn = vi.fn();
    render(<QuizQuestionCard question="2+2?" choices={[{ id: "a", label: "3" }, { id: "b", label: "4" }]} answerId="b" onAnswer={fn} />);
    fireEvent.click(screen.getByText("4"));
    expect(fn).toHaveBeenCalledWith("b", true);
  });

  it("ReadingProgressBar shows controlled progress", () => {
    render(<ReadingProgressBar progress={0.5} />);
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("50");
  });
});
