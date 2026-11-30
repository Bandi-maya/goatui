import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ChessclubBoardNumberRow, ChessclubClockSetRow, ChessclubColourAssignRow, ChessclubResultSlipRow, ChessclubByeRequestRow, ChessclubWithdrawalRow, ChessclubTiebreakRow, ChessclubArbiterCallRow, ChessclubNotationSheetRow, ChessclubPieceCountRow, ChessclubPrizeRow, ChessclubLateStartRow } from "../src";

describe("chessclub rows", () => {
  it("ChessclubBoardNumberRow says Seated or Not seated", () => {
    const { rerender } = render(<ChessclubBoardNumberRow board="Board 4" seated />);
    expect(screen.getByText("Board 4")).toBeInTheDocument();
    expect(screen.getByText("Seated")).toBeInTheDocument();
    rerender(<ChessclubBoardNumberRow board="Board 9" seated={false} />);
    expect(screen.getByText("Board 9")).toBeInTheDocument();
    expect(screen.getByText("Not seated")).toBeInTheDocument();
  });
  it("ChessclubClockSetRow says Set or Not set", () => {
    const { rerender } = render(<ChessclubClockSetRow clock="Clock 15 plus 10" configured />);
    expect(screen.getByText("Clock 15 plus 10")).toBeInTheDocument();
    expect(screen.getByText("Set")).toBeInTheDocument();
    rerender(<ChessclubClockSetRow clock="Clock 90 plus 30" configured={false} />);
    expect(screen.getByText("Clock 90 plus 30")).toBeInTheDocument();
    expect(screen.getByText("Not set")).toBeInTheDocument();
  });
  it("ChessclubColourAssignRow says White or Black", () => {
    const { rerender } = render(<ChessclubColourAssignRow colour="Player A" white />);
    expect(screen.getByText("Player A")).toBeInTheDocument();
    expect(screen.getByText("White")).toBeInTheDocument();
    rerender(<ChessclubColourAssignRow colour="Player B" white={false} />);
    expect(screen.getByText("Player B")).toBeInTheDocument();
    expect(screen.getByText("Black")).toBeInTheDocument();
  });
  it("ChessclubResultSlipRow says Returned or Outstanding", () => {
    const { rerender } = render(<ChessclubResultSlipRow slip="Slip for board 4" returned />);
    expect(screen.getByText("Slip for board 4")).toBeInTheDocument();
    expect(screen.getByText("Returned")).toBeInTheDocument();
    rerender(<ChessclubResultSlipRow slip="Slip for board 9" returned={false} />);
    expect(screen.getByText("Slip for board 9")).toBeInTheDocument();
    expect(screen.getByText("Outstanding")).toBeInTheDocument();
  });
  it("ChessclubByeRequestRow says Granted or Declined", () => {
    const { rerender } = render(<ChessclubByeRequestRow bye="Bye in round 3" granted />);
    expect(screen.getByText("Bye in round 3")).toBeInTheDocument();
    expect(screen.getByText("Granted")).toBeInTheDocument();
    rerender(<ChessclubByeRequestRow bye="Bye in round 5" granted={false} />);
    expect(screen.getByText("Bye in round 5")).toBeInTheDocument();
    expect(screen.getByText("Declined")).toBeInTheDocument();
  });
  it("ChessclubWithdrawalRow says Withdrawn or Playing", () => {
    const { rerender } = render(<ChessclubWithdrawalRow entry="Entry 17" withdrawn />);
    expect(screen.getByText("Entry 17")).toBeInTheDocument();
    expect(screen.getByText("Withdrawn")).toBeInTheDocument();
    rerender(<ChessclubWithdrawalRow entry="Entry 22" withdrawn={false} />);
    expect(screen.getByText("Entry 22")).toBeInTheDocument();
    expect(screen.getByText("Playing")).toBeInTheDocument();
  });
  it("ChessclubTiebreakRow says Applied or Not applied", () => {
    const { rerender } = render(<ChessclubTiebreakRow tiebreak="Buchholz tiebreak" applied />);
    expect(screen.getByText("Buchholz tiebreak")).toBeInTheDocument();
    expect(screen.getByText("Applied")).toBeInTheDocument();
    rerender(<ChessclubTiebreakRow tiebreak="Sonneborn tiebreak" applied={false} />);
    expect(screen.getByText("Sonneborn tiebreak")).toBeInTheDocument();
    expect(screen.getByText("Not applied")).toBeInTheDocument();
  });
  it("ChessclubArbiterCallRow says Answered or Waiting", () => {
    const { rerender } = render(<ChessclubArbiterCallRow call="Call from board 6" answered />);
    expect(screen.getByText("Call from board 6")).toBeInTheDocument();
    expect(screen.getByText("Answered")).toBeInTheDocument();
    rerender(<ChessclubArbiterCallRow call="Call from board 11" answered={false} />);
    expect(screen.getByText("Call from board 11")).toBeInTheDocument();
    expect(screen.getByText("Waiting")).toBeInTheDocument();
  });
  it("ChessclubNotationSheetRow says Collected or Not collected", () => {
    const { rerender } = render(<ChessclubNotationSheetRow sheet="Sheet, round 2" collected />);
    expect(screen.getByText("Sheet, round 2")).toBeInTheDocument();
    expect(screen.getByText("Collected")).toBeInTheDocument();
    rerender(<ChessclubNotationSheetRow sheet="Sheet, round 3" collected={false} />);
    expect(screen.getByText("Sheet, round 3")).toBeInTheDocument();
    expect(screen.getByText("Not collected")).toBeInTheDocument();
  });
  it("ChessclubPieceCountRow says Counted or Not counted", () => {
    const { rerender } = render(<ChessclubPieceCountRow pieces="Spare set A" counted />);
    expect(screen.getByText("Spare set A")).toBeInTheDocument();
    expect(screen.getByText("Counted")).toBeInTheDocument();
    rerender(<ChessclubPieceCountRow pieces="Spare set B" counted={false} />);
    expect(screen.getByText("Spare set B")).toBeInTheDocument();
    expect(screen.getByText("Not counted")).toBeInTheDocument();
  });
  it("ChessclubPrizeRow says Awarded or Not awarded", () => {
    const { rerender } = render(<ChessclubPrizeRow prize="Junior prize" awarded />);
    expect(screen.getByText("Junior prize")).toBeInTheDocument();
    expect(screen.getByText("Awarded")).toBeInTheDocument();
    rerender(<ChessclubPrizeRow prize="Veteran prize" awarded={false} />);
    expect(screen.getByText("Veteran prize")).toBeInTheDocument();
    expect(screen.getByText("Not awarded")).toBeInTheDocument();
  });
  it("ChessclubLateStartRow says Started or Not started", () => {
    const { rerender } = render(<ChessclubLateStartRow start="Round at 14:00" started />);
    expect(screen.getByText("Round at 14:00")).toBeInTheDocument();
    expect(screen.getByText("Started")).toBeInTheDocument();
    rerender(<ChessclubLateStartRow start="Round at 16:30" started={false} />);
    expect(screen.getByText("Round at 16:30")).toBeInTheDocument();
    expect(screen.getByText("Not started")).toBeInTheDocument();
  });
});
