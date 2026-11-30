import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ChessclubBoardsSetOutRow } from "../src/components/chessclub-boards-set-out-row";
import { ChessclubPiecesCountedRow } from "../src/components/chessclub-pieces-counted-row";
import { ChessclubClocksResetRow } from "../src/components/chessclub-clocks-reset-row";
import { ChessclubPairingsPostedRow } from "../src/components/chessclub-pairings-posted-row";
import { ChessclubRatingListPrintedRow } from "../src/components/chessclub-rating-list-printed-row";
import { ChessclubLateEntryAddedRow } from "../src/components/chessclub-late-entry-added-row";
import { ChessclubByeAssignedRow } from "../src/components/chessclub-bye-assigned-row";
import { ChessclubResultSlipsCollectedRow } from "../src/components/chessclub-result-slips-collected-row";
import { ChessclubScoresheetsStackedRow } from "../src/components/chessclub-scoresheets-stacked-row";
import { ChessclubTeaUrnFilledRow } from "../src/components/chessclub-tea-urn-filled-row";
import { ChessclubSubsPaidRow } from "../src/components/chessclub-subs-paid-row";
import { ChessclubTrophyPolishedRow } from "../src/components/chessclub-trophy-polished-row";

describe("windscreen repair workshop desk", () => {
  it("ChessclubBoardsSetOutRow", () => {
    const { rerender } = render(<ChessclubBoardsSetOutRow />);
    expect(screen.getByText("Not set out")).toBeTruthy();
    rerender(<ChessclubBoardsSetOutRow set />);
    expect(screen.getByText("Set out")).toBeTruthy();
  });
  it("ChessclubPiecesCountedRow", () => {
    const { rerender } = render(<ChessclubPiecesCountedRow />);
    expect(screen.getByText("Not counted")).toBeTruthy();
    rerender(<ChessclubPiecesCountedRow counted />);
    expect(screen.getByText("Counted")).toBeTruthy();
  });
  it("ChessclubClocksResetRow", () => {
    const { rerender } = render(<ChessclubClocksResetRow />);
    expect(screen.getByText("Not reset")).toBeTruthy();
    rerender(<ChessclubClocksResetRow reset />);
    expect(screen.getByText("Reset")).toBeTruthy();
  });
  it("ChessclubPairingsPostedRow", () => {
    const { rerender } = render(<ChessclubPairingsPostedRow />);
    expect(screen.getByText("Not posted")).toBeTruthy();
    rerender(<ChessclubPairingsPostedRow posted />);
    expect(screen.getByText("Posted")).toBeTruthy();
  });
  it("ChessclubRatingListPrintedRow", () => {
    const { rerender } = render(<ChessclubRatingListPrintedRow />);
    expect(screen.getByText("Not printed")).toBeTruthy();
    rerender(<ChessclubRatingListPrintedRow printed />);
    expect(screen.getByText("Printed")).toBeTruthy();
  });
  it("ChessclubLateEntryAddedRow", () => {
    const { rerender } = render(<ChessclubLateEntryAddedRow />);
    expect(screen.getByText("Not added")).toBeTruthy();
    rerender(<ChessclubLateEntryAddedRow added />);
    expect(screen.getByText("Added")).toBeTruthy();
  });
  it("ChessclubByeAssignedRow", () => {
    const { rerender } = render(<ChessclubByeAssignedRow />);
    expect(screen.getByText("Not assigned")).toBeTruthy();
    rerender(<ChessclubByeAssignedRow assigned />);
    expect(screen.getByText("Assigned")).toBeTruthy();
  });
  it("ChessclubResultSlipsCollectedRow", () => {
    const { rerender } = render(<ChessclubResultSlipsCollectedRow />);
    expect(screen.getByText("Not collected")).toBeTruthy();
    rerender(<ChessclubResultSlipsCollectedRow collected />);
    expect(screen.getByText("Collected")).toBeTruthy();
  });
  it("ChessclubScoresheetsStackedRow", () => {
    const { rerender } = render(<ChessclubScoresheetsStackedRow />);
    expect(screen.getByText("Not stacked")).toBeTruthy();
    rerender(<ChessclubScoresheetsStackedRow stacked />);
    expect(screen.getByText("Stacked")).toBeTruthy();
  });
  it("ChessclubTeaUrnFilledRow", () => {
    const { rerender } = render(<ChessclubTeaUrnFilledRow />);
    expect(screen.getByText("Not filled")).toBeTruthy();
    rerender(<ChessclubTeaUrnFilledRow filled />);
    expect(screen.getByText("Filled")).toBeTruthy();
  });
  it("ChessclubSubsPaidRow", () => {
    const { rerender } = render(<ChessclubSubsPaidRow />);
    expect(screen.getByText("Not paid")).toBeTruthy();
    rerender(<ChessclubSubsPaidRow paid />);
    expect(screen.getByText("Paid")).toBeTruthy();
  });
  it("ChessclubTrophyPolishedRow", () => {
    const { rerender } = render(<ChessclubTrophyPolishedRow />);
    expect(screen.getByText("Not polished")).toBeTruthy();
    rerender(<ChessclubTrophyPolishedRow polished />);
    expect(screen.getByText("Polished")).toBeTruthy();
  });
});
