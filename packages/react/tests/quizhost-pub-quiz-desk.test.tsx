import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { QuizhostTeamRegisteredRow } from "../src/components/quizhost-team-registered-row";
import { QuizhostAnswerSheetsHandedRow } from "../src/components/quizhost-answer-sheets-handed-row";
import { QuizhostPensSuppliedRow } from "../src/components/quizhost-pens-supplied-row";
import { QuizhostTableNumberGivenRow } from "../src/components/quizhost-table-number-given-row";
import { QuizhostBuzzerTestedRow } from "../src/components/quizhost-buzzer-tested-row";
import { QuizhostMicLevelSetRow } from "../src/components/quizhost-mic-level-set-row";
import { QuizhostRoundReadRow } from "../src/components/quizhost-round-read-row";
import { QuizhostJokerDeclaredRow } from "../src/components/quizhost-joker-declared-row";
import { QuizhostAnswersCollectedRow } from "../src/components/quizhost-answers-collected-row";
import { QuizhostMarkingSwappedRow } from "../src/components/quizhost-marking-swapped-row";
import { QuizhostTiebreakPreparedRow } from "../src/components/quizhost-tiebreak-prepared-row";
import { QuizhostRaffleDrawnRow } from "../src/components/quizhost-raffle-drawn-row";

describe("pub quiz host desk", () => {
  it("QuizhostTeamRegisteredRow", () => {
    const { rerender } = render(<QuizhostTeamRegisteredRow />);
    expect(screen.getByText("Not registered")).toBeTruthy();
    rerender(<QuizhostTeamRegisteredRow registered />);
    expect(screen.getByText("Registered")).toBeTruthy();
  });
  it("QuizhostAnswerSheetsHandedRow", () => {
    const { rerender } = render(<QuizhostAnswerSheetsHandedRow />);
    expect(screen.getByText("Not handed out")).toBeTruthy();
    rerender(<QuizhostAnswerSheetsHandedRow handed />);
    expect(screen.getByText("Handed out")).toBeTruthy();
  });
  it("QuizhostPensSuppliedRow", () => {
    const { rerender } = render(<QuizhostPensSuppliedRow />);
    expect(screen.getByText("Not supplied")).toBeTruthy();
    rerender(<QuizhostPensSuppliedRow supplied />);
    expect(screen.getByText("Supplied")).toBeTruthy();
  });
  it("QuizhostTableNumberGivenRow", () => {
    const { rerender } = render(<QuizhostTableNumberGivenRow />);
    expect(screen.getByText("Not given")).toBeTruthy();
    rerender(<QuizhostTableNumberGivenRow given />);
    expect(screen.getByText("Given")).toBeTruthy();
  });
  it("QuizhostBuzzerTestedRow", () => {
    const { rerender } = render(<QuizhostBuzzerTestedRow />);
    expect(screen.getByText("Not tested")).toBeTruthy();
    rerender(<QuizhostBuzzerTestedRow tested />);
    expect(screen.getByText("Tested")).toBeTruthy();
  });
  it("QuizhostMicLevelSetRow", () => {
    const { rerender } = render(<QuizhostMicLevelSetRow />);
    expect(screen.getByText("Not set")).toBeTruthy();
    rerender(<QuizhostMicLevelSetRow set />);
    expect(screen.getByText("Set")).toBeTruthy();
  });
  it("QuizhostRoundReadRow", () => {
    const { rerender } = render(<QuizhostRoundReadRow />);
    expect(screen.getByText("Not read")).toBeTruthy();
    rerender(<QuizhostRoundReadRow read />);
    expect(screen.getByText("Read")).toBeTruthy();
  });
  it("QuizhostJokerDeclaredRow", () => {
    const { rerender } = render(<QuizhostJokerDeclaredRow />);
    expect(screen.getByText("Not declared")).toBeTruthy();
    rerender(<QuizhostJokerDeclaredRow declared />);
    expect(screen.getByText("Declared")).toBeTruthy();
  });
  it("QuizhostAnswersCollectedRow", () => {
    const { rerender } = render(<QuizhostAnswersCollectedRow />);
    expect(screen.getByText("Not collected")).toBeTruthy();
    rerender(<QuizhostAnswersCollectedRow collected />);
    expect(screen.getByText("Collected")).toBeTruthy();
  });
  it("QuizhostMarkingSwappedRow", () => {
    const { rerender } = render(<QuizhostMarkingSwappedRow />);
    expect(screen.getByText("Not swapped")).toBeTruthy();
    rerender(<QuizhostMarkingSwappedRow swapped />);
    expect(screen.getByText("Swapped")).toBeTruthy();
  });
  it("QuizhostTiebreakPreparedRow", () => {
    const { rerender } = render(<QuizhostTiebreakPreparedRow />);
    expect(screen.getByText("Not prepared")).toBeTruthy();
    rerender(<QuizhostTiebreakPreparedRow prepared />);
    expect(screen.getByText("Prepared")).toBeTruthy();
  });
  it("QuizhostRaffleDrawnRow", () => {
    const { rerender } = render(<QuizhostRaffleDrawnRow />);
    expect(screen.getByText("Not drawn")).toBeTruthy();
    rerender(<QuizhostRaffleDrawnRow drawn />);
    expect(screen.getByText("Drawn")).toBeTruthy();
  });
});
