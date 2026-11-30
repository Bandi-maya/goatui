import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  LiveScoreHeader,
  PlayByPlayRow,
  PlayerStatCompareRow,
  StartingXiCard, LeagueTableRowCatalog as LeagueTableRow,
  MatchTimelineEventRow,
  FantasyPointsTile,
  InjuryReportRow,
  FixtureCountdownCard,
  StandingsMovementChip,
  VarDecisionCard,
  PenaltyShootoutStrip,
} from "../src";

describe("real-time sports & fan components", () => {
  it("LiveScoreHeader shows the live minute and score", () => {
    render(<LiveScoreHeader />);
    expect(screen.getByText(/LIVE 67/)).toBeInTheDocument();
    expect(screen.getByText("2 - 1")).toBeInTheDocument();
  });

  it("PlayByPlayRow renders newest events with kind chips", () => {
    render(<PlayByPlayRow />);
    expect(screen.getByText("GOAL")).toBeInTheDocument();
    expect(screen.getByText(/heads in the corner/i)).toBeInTheDocument();
  });

  it("PlayerStatCompareRow exposes both players' values as images", () => {
    render(<PlayerStatCompareRow />);
    expect(screen.getByLabelText("Chhangte Goals: 11")).toBeInTheDocument();
    expect(screen.getByLabelText("Chhetri Assists: 7")).toBeInTheDocument();
  });

  it("StartingXiCard groups players by formation line", () => {
    const onSelect = vi.fn();
    render(<StartingXiCard onSelect={onSelect} />);
    expect(screen.getByText("4-3-2")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /11 chhetri/i }));
    expect(onSelect).toHaveBeenCalledWith("f2");
  });

  it("LeagueTableRow renders form dots and highlights the club", () => {
    render(<LeagueTableRow />);
    expect(screen.getByText("Mohun Bagan")).toBeInTheDocument();
    expect(screen.getAllByText("W").length).toBeGreaterThan(0);
  });

  it("MatchTimelineEventRow renders events on the minute rail", () => {
    render(<MatchTimelineEventRow />);
    expect(screen.getByText(/opens the scoring/i)).toBeInTheDocument();
    expect(screen.getByText(/full time after/i)).toBeInTheDocument();
  });

  it("FantasyPointsTile totals the breakdown", () => {
    render(<FantasyPointsTile />);
    expect(screen.getByText("16")).toBeInTheDocument();
    expect(screen.getByText("+8")).toBeInTheDocument();
    expect(screen.getByText("-1")).toBeInTheDocument();
  });

  it("InjuryReportRow shows status pills", () => {
    render(<InjuryReportRow />);
    expect(screen.getByText("Doubtful")).toBeInTheDocument();
    expect(screen.getByText("Out")).toBeInTheDocument();
    expect(screen.getByText("Back")).toBeInTheDocument();
  });

  it("FixtureCountdownCard shows both teams and countdown units", () => {
    render(<FixtureCountdownCard />);
    expect(screen.getByText("Chennai City")).toBeInTheDocument();
    expect(screen.getByText("days")).toBeInTheDocument();
    expect(screen.getByText("Marina Arena")).toBeInTheDocument();
  });

  it("StandingsMovementChip shows upward movement", () => {
    render(<StandingsMovementChip />);
    expect(screen.getByText("#2")).toBeInTheDocument();
    expect(screen.getByText("3")).toBeInTheDocument();
  });

  it("VarDecisionCard announces the decision on resolve", () => {
    render(<VarDecisionCard />);
    fireEvent.click(screen.getByRole("button", { name: /show the decision/i }));
    expect(screen.getByText(/no penalty\. play on\./i)).toBeInTheDocument();
  });

  it("PenaltyShootoutStrip computes both sides' scores", () => {
    render(<PenaltyShootoutStrip />);
    expect(screen.getAllByLabelText("scored")).toHaveLength(5);
    expect(screen.getAllByLabelText("missed")).toHaveLength(3);
  });
});
