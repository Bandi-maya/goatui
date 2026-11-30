import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { LessonStepCard } from "../src/components/lesson-step-card";
import { ChallengeTestResultRow } from "../src/components/challenge-test-result-row";
import { CompilerErrorRow } from "../src/components/compiler-error-row";
import { LearningPathTrack } from "../src/components/learning-path-track";
import { HintLadderRow } from "../src/components/hint-ladder-row";
import { ChallengeDifficultyTag } from "../src/components/challenge-difficulty-tag";
import { SubmissionHistoryRow } from "../src/components/submission-history-row";
import { CodeAnnotationRow } from "../src/components/code-annotation-row";
import { ApiRequestBuilderRow } from "../src/components/api-request-builder-row";
import { ResponseStatusChip } from "../src/components/response-status-chip";
import { DebugControlsRow } from "../src/components/debug-controls-row";
import { AchievementBadgeTile } from "../src/components/achievement-badge-tile";

describe("LessonStepCard", () => {
  it("step badge and snippet render", () => {
    render(<LessonStepCard />);
    expect(screen.getByText("Step 3 of 8")).toBeInTheDocument();
    expect(screen.getByText(/for \(const badge of badges\)/)).toBeInTheDocument();
  });
});

describe("ChallengeTestResultRow", () => {
  it("fail shows expected vs actual", () => {
    render(<ChallengeTestResultRow status="fail" />);
    expect(screen.getByText("Fail")).toBeInTheDocument();
    expect(screen.getByText("[0]")).toBeInTheDocument();
    expect(screen.getByText("[]")).toBeInTheDocument();
  });
});

describe("CompilerErrorRow", () => {
  it("explain action and location", () => {
    const onExplain = vi.fn();
    render(<CompilerErrorRow onExplain={onExplain} />);
    expect(screen.getByText(/badges\.ts/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Explain" }));
    expect(onExplain).toHaveBeenCalled();
  });
});

describe("LearningPathTrack", () => {
  it("progressbar with counts", () => {
    render(<LearningPathTrack />);
    const bar = screen.getByRole("progressbar");
    expect(bar).toHaveAttribute("aria-valuenow", "12");
    expect(bar).toHaveAttribute("aria-valuemax", "20");
    expect(screen.getByText(/2 of 4 badges earned/)).toBeInTheDocument();
  });
});

describe("HintLadderRow", () => {
  it("reveals hints one at a time", () => {
    const onReveal = vi.fn();
    render(<HintLadderRow onReveal={onReveal} />);
    const btn = screen.getByRole("button", { name: /Reveal next hint \(2 left\)/ });
    fireEvent.click(btn);
    expect(onReveal).toHaveBeenCalledWith(2);
    expect(screen.getByText(/Keep a running total/)).toBeInTheDocument();
  });
});

describe("ChallengeDifficultyTag", () => {
  it("difficulty and solved count", () => {
    render(<ChallengeDifficultyTag difficulty="hard" solved={342} />);
    expect(screen.getByText(/hard/)).toBeInTheDocument();
    expect(screen.getByText(/342 solved/)).toBeInTheDocument();
  });
});

describe("SubmissionHistoryRow", () => {
  it("verdict and stats", () => {
    render(<SubmissionHistoryRow status="time-limit" />);
    expect(screen.getByText("Time limit exceeded")).toBeInTheDocument();
    expect(screen.getByText("42ms")).toBeInTheDocument();
  });
});

describe("CodeAnnotationRow", () => {
  it("code and note render", () => {
    render(<CodeAnnotationRow />);
    expect(screen.getByText(/badges\.reduce/)).toBeInTheDocument();
    expect(screen.getByText(/reduce folds the array/)).toBeInTheDocument();
  });
});

describe("ApiRequestBuilderRow", () => {
  it("send with chosen method and url", () => {
    const onSend = vi.fn();
    render(<ApiRequestBuilderRow onSend={onSend} />);
    fireEvent.change(screen.getByLabelText("HTTP method"), { target: { value: "POST" } });
    fireEvent.change(screen.getByLabelText("Request URL"), { target: { value: "/api/submit" } });
    fireEvent.click(screen.getByRole("button", { name: "Send" }));
    expect(onSend).toHaveBeenCalledWith("POST", "/api/submit");
  });
});

describe("ResponseStatusChip", () => {
  it("status text and time", () => {
    render(<ResponseStatusChip status={404} duration="8ms" />);
    expect(screen.getByText("404 Not Found")).toBeInTheDocument();
    expect(screen.getByText(/8ms/)).toBeInTheDocument();
  });
});

describe("DebugControlsRow", () => {
  it("step action; disabled while running", () => {
    const onAction = vi.fn();
    const { rerender } = render(<DebugControlsRow onAction={onAction} />);
    fireEvent.click(screen.getByRole("button", { name: "Step over" }));
    expect(onAction).toHaveBeenCalledWith("step-over");
    rerender(<DebugControlsRow state="running" onAction={onAction} />);
    expect(screen.getByRole("button", { name: "Step over" })).toBeDisabled();
  });
});

describe("AchievementBadgeTile", () => {
  it("locked progress and unlocked date", () => {
    const { rerender } = render(<AchievementBadgeTile />);
    expect(screen.getByText("7")).toBeInTheDocument();
    rerender(<AchievementBadgeTile unlocked />);
    expect(screen.getByText(/Unlocked Nov 24/)).toBeInTheDocument();
  });
});
