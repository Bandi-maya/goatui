import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { LeagueTableRow } from "../src/components/league-table-row";
import { PlayerStatTile } from "../src/components/player-stat-tile";
import { ScoreTickerChip } from "../src/components/score-ticker-chip";
import { FormationPitchTile } from "../src/components/formation-pitch-tile";
import { MatchEventRow } from "../src/components/match-event-row";
import { MovementArrowChip } from "../src/components/movement-arrow-chip";
import { TopScorerRow } from "../src/components/top-scorer-row";
import { TransferRumorRow } from "../src/components/transfer-rumor-row";
import { SeasonProgressBar } from "../src/components/season-progress-bar";
import { HeadToHeadBar } from "../src/components/head-to-head-bar";
import { InjuryNoteRow } from "../src/components/injury-note-row";
import { MatchReportCard } from "../src/components/match-report-card";


describe("LeagueTableRow", () => {
  it("record, points and form dots", () => {
    render(<LeagueTableRow />);
    expect(screen.getByText("Harbor United")).toBeInTheDocument();
    expect(screen.getByText("59")).toBeInTheDocument();
    expect(screen.getByText("+31")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: /Form: W, W, D, W, L/ })).toBeInTheDocument();
  });
});

describe("PlayerStatTile", () => {
  it("aggregate stats and rating", () => {
    render(<PlayerStatTile />);
    expect(screen.getByText("Marco Estève")).toBeInTheDocument();
    expect(screen.getByText("17")).toBeInTheDocument();
    expect(screen.getByText("7.8")).toBeInTheDocument();
  });
});

describe("ScoreTickerChip", () => {
  it("live score with minute", () => {
    render(<ScoreTickerChip />);
    expect(screen.getByText("2-1")).toBeInTheDocument();
    expect(screen.getAllByText(/67/).length).toBeGreaterThan(0);
  });
});

describe("FormationPitchTile", () => {
  it("formation label", () => {
    render(<FormationPitchTile />);
    expect(screen.getByText("4-3-3")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: /4-3-3 formation/ })).toBeInTheDocument();
  });
});

describe("MatchEventRow", () => {
  it("minute, type and player", () => {
    render(<MatchEventRow />);
    expect(screen.getByText("Goal")).toBeInTheDocument();
    expect(screen.getByText("Marco Estève")).toBeInTheDocument();
    expect(screen.getByText(/54/)).toBeInTheDocument();
  });
});

describe("MovementArrowChip", () => {
  it("up, down and flat states", () => {
    const { rerender } = render(<MovementArrowChip movement={2} />);
    expect(screen.getByLabelText("Up 2 places")).toBeInTheDocument();
    rerender(<MovementArrowChip movement={-1} />);
    expect(screen.getByLabelText("Down 1 places")).toBeInTheDocument();
    rerender(<MovementArrowChip movement={0} />);
    expect(screen.getByLabelText("No movement")).toBeInTheDocument();
  });
});

describe("TopScorerRow", () => {
  it("goals and assists", () => {
    render(<TopScorerRow />);
    expect(screen.getByText(/17/)).toBeInTheDocument();
    expect(screen.getByText(/6 assists/)).toBeInTheDocument();
    expect(screen.getByText(/3 pens/)).toBeInTheDocument();
  });
});

describe("TransferRumorRow", () => {
  it("clubs, fee and reliability bar", () => {
    render(<TransferRumorRow />);
    expect(screen.getByText(/FC Meridian/)).toBeInTheDocument();
    expect(screen.getByText(/€38m/)).toBeInTheDocument();
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "64");
  });
});

describe("SeasonProgressBar", () => {
  it("matchday progress", () => {
    render(<SeasonProgressBar />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "28");
    expect(screen.getByText(/74%/)).toBeInTheDocument();
  });
});

describe("HeadToHeadBar", () => {
  it("split with totals", () => {
    render(<HeadToHeadBar />);
    expect(screen.getByText("Last 21 meetings")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: /9 wins, 5 draws/ })).toBeInTheDocument();
  });
});

describe("InjuryNoteRow", () => {
  it("status and return date", () => {
    render(<InjuryNoteRow />);
    expect(screen.getByText("Doubtful")).toBeInTheDocument();
    expect(screen.getByText(/back Dec 6/)).toBeInTheDocument();
  });
});

describe("MatchReportCard", () => {
  it("score, stats and potm", () => {
    render(<MatchReportCard />);
    expect(screen.getByText("2-1")).toBeInTheDocument();
    expect(screen.getByText("1.8")).toBeInTheDocument();
    expect(screen.getByText(/Player of the match/)).toBeInTheDocument();
  });
});
