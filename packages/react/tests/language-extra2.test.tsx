import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { FlashcardFlipCard } from "../src/components/flashcard-flip-card";
import { SrsRatingRow } from "../src/components/srs-rating-row";
import { DueCardsTile } from "../src/components/due-cards-tile";
import { DeckProgressBar } from "../src/components/deck-progress-bar";
import { QuizOptionRow } from "../src/components/quiz-option-row";
import { TypingAnswerRow } from "../src/components/typing-answer-row";
import { ReviewForecastTile } from "../src/components/review-forecast-tile";
import { PronunciationRow } from "../src/components/pronunciation-row";
import { MistakeReviewRow } from "../src/components/mistake-review-row";
import { StudySummaryTile } from "../src/components/study-summary-tile";
import { ExamReadinessTile } from "../src/components/exam-readiness-tile";
import { ConjugationDrillRow } from "../src/components/conjugation-drill-row";


describe("FlashcardFlipCard", () => {
  it("flips on tap", () => {
    const onFlippedChange = vi.fn();
    render(<FlashcardFlipCard front="el gato" back="the cat" onFlippedChange={onFlippedChange} />);
    fireEvent.click(screen.getByRole("button"));
    expect(onFlippedChange).toHaveBeenCalledWith(true);
  });
});

describe("SrsRatingRow", () => {
  it("rating select with intervals", () => {
    const onSelect = vi.fn();
    render(<SrsRatingRow onSelect={onSelect} />);
    fireEvent.click(screen.getByRole("button", { name: /good/i }));
    expect(onSelect).toHaveBeenCalledWith("good");
  });
});

describe("DueCardsTile", () => {
  it("counts and caught-up state", () => {
    const { rerender } = render(<DueCardsTile due={48} newCards={12} />);
    expect(screen.getByText("48")).toBeInTheDocument();
    rerender(<DueCardsTile due={0} newCards={0} />);
    expect(screen.getByRole("button")).toBeDisabled();
  });
});

describe("DeckProgressBar", () => {
  it("split with legend", () => {
    render(<DeckProgressBar mastered={420} learning={180} newCards={90} />);
    expect(screen.getByText("690 cards")).toBeInTheDocument();
    expect(screen.getByRole("img")).toHaveAttribute("aria-label", expect.stringContaining("420 mastered"));
  });
});

describe("QuizOptionRow", () => {
  it("states render; result rows disabled", () => {
    render(<QuizOptionRow state="correct" text="el gato" />);
    expect(screen.getByRole("button")).toBeDisabled();
    expect(screen.getByText("Correct")).toBeInTheDocument();
  });
});

describe("TypingAnswerRow", () => {
  it("submit and hint", () => {
    const onSubmit = vi.fn();
    render(<TypingAnswerRow onSubmit={onSubmit} />);
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "el gato" } });
    fireEvent.click(screen.getByRole("button", { name: "Check" }));
    expect(onSubmit).toHaveBeenCalledWith("el gato");
    fireEvent.click(screen.getByRole("button", { name: "Show hint" }));
    expect(screen.getByText(/Starts with/)).toBeInTheDocument();
  });
});

describe("ReviewForecastTile", () => {
  it("weekly total", () => {
    render(<ReviewForecastTile />);
    expect(screen.getByText("221 due this week")).toBeInTheDocument();
  });
});

describe("PronunciationRow", () => {
  it("play and slow play", () => {
    const onPlay = vi.fn();
    const onPlaySlow = vi.fn();
    render(<PronunciationRow word="el gato" onPlay={onPlay} onPlaySlow={onPlaySlow} />);
    fireEvent.click(screen.getByLabelText("Play el gato"));
    fireEvent.click(screen.getByLabelText("Play el gato slowly"));
    expect(onPlay).toHaveBeenCalled();
    expect(onPlaySlow).toHaveBeenCalled();
  });
});

describe("MistakeReviewRow", () => {
  it("wrong to correct", () => {
    render(<MistakeReviewRow timesWrong={3} />);
    expect(screen.getByText(/missed 3 times/)).toBeInTheDocument();
    expect(screen.getByText("el gato", { selector: ".text-success" })).toBeInTheDocument();
  });
});

describe("StudySummaryTile", () => {
  it("summary stats", () => {
    render(<StudySummaryTile />);
    expect(screen.getByText("86%")).toBeInTheDocument();
    expect(screen.getByText(/7 cards will come back/)).toBeInTheDocument();
  });
});

describe("ExamReadinessTile", () => {
  it("overall and per-skill bars", () => {
    render(<ExamReadinessTile />);
    expect(screen.getByText("60% overall")).toBeInTheDocument();
    expect(screen.getAllByRole("progressbar")).toHaveLength(4);
  });
});

describe("ConjugationDrillRow", () => {
  it("reveal answer", () => {
    render(<ConjugationDrillRow />);
    fireEvent.click(screen.getByRole("button", { name: "Reveal" }));
    expect(screen.getByText("hable")).toBeInTheDocument();
  });
});
