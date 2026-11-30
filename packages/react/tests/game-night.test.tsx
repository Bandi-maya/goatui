import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { PlayerScoreRow, RoundTrackerStepper, TurnOrderChips, TieBreakNoticeRow, HouseRulesNoteCard, SnackDrinkTallyRow, GameNightRsvpTile, ScoreHistorySparkRow, SnackRunVoteRow, HostRotationTile, NightHighlightCard, LateArrivalNoticeRow } from "../src";

describe("PlayerScoreRow", () => {
  it("adds the quick amounts", () => {
    const f = vi.fn();
    render(<PlayerScoreRow name="Asha" score={42} rank={1} onAdd={f} />);
    fireEvent.click(screen.getByRole("button", { name: "Add 5 to Asha" }));
    expect(f).toHaveBeenCalledWith(5);
    expect(screen.getByLabelText("Asha score 42")).toBeInTheDocument();
    expect(screen.getByText("1.")).toBeInTheDocument();
  });
  it("uses custom amounts and hides buttons without onAdd", () => {
    const { rerender } = render(<PlayerScoreRow name="Ravi" score={3} quickAdd={[2, 3]} onAdd={() => {}} />);
    expect(screen.getAllByRole("button")).toHaveLength(2);
    rerender(<PlayerScoreRow name="Ravi" score={3} />);
    expect(screen.queryByRole("button")).toBeNull();
  });
});
describe("RoundTrackerStepper", () => {
  it("steps and respects the bounds", () => {
    const f = vi.fn();
    const { rerender } = render(<RoundTrackerStepper round={1} total={3} onRoundChange={f} />);
    expect(screen.getByText("of 3")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Previous round" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Next round" }));
    expect(f).toHaveBeenCalledWith(2);
    rerender(<RoundTrackerStepper round={3} total={3} onRoundChange={f} />);
    expect(screen.getByRole("button", { name: "Next round" })).toBeDisabled();
  });
});
describe("TurnOrderChips", () => {
  it("marks the active player and picks", () => {
    const f = vi.fn();
    render(<TurnOrderChips players={[{ id: "a", name: "Asha" }, { id: "r", name: "Ravi" }]} activeId="r" onPick={f} />);
    expect(screen.getByText("Up now")).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")[1]).toHaveAttribute("aria-current", "step");
    fireEvent.click(screen.getByRole("button", { name: /Asha/ }));
    expect(f).toHaveBeenCalledWith("a");
  });
});
describe("TieBreakNoticeRow", () => {
  it("names the tie and resolves", () => {
    const f = vi.fn();
    render(<TieBreakNoticeRow players={["Asha", "Ravi"]} score={50} rule="Fewest turns wins." onResolve={f} />);
    expect(screen.getByRole("status")).toHaveTextContent("Tie: Asha and Ravi on 50");
    fireEvent.click(screen.getByRole("button", { name: "Break tie" }));
    expect(f).toHaveBeenCalled();
  });
});
describe("HouseRulesNoteCard", () => {
  it("lists rules and edits", () => {
    const f = vi.fn();
    render(<HouseRulesNoteCard rules={["No phones", "Loser picks snacks"]} onEdit={f} />);
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    fireEvent.click(screen.getByRole("button", { name: "Edit House rules" }));
    expect(f).toHaveBeenCalled();
  });
});
describe("SnackDrinkTallyRow", () => {
  it("counts and stops at zero", () => {
    const f = vi.fn();
    const { rerender } = render(<SnackDrinkTallyRow item="Chips" count={2} onCountChange={f} />);
    fireEvent.click(screen.getByRole("button", { name: "More Chips" }));
    fireEvent.click(screen.getByRole("button", { name: "Fewer Chips" }));
    expect(f).toHaveBeenCalledWith(3); expect(f).toHaveBeenCalledWith(1);
    rerender(<SnackDrinkTallyRow item="Chips" count={0} onCountChange={f} />);
    expect(screen.getByRole("button", { name: "Fewer Chips" })).toBeDisabled();
  });
});
describe("GameNightRsvpTile", () => {
  it("words the seats", () => {
    const { rerender } = render(<GameNightRsvpTile going={4} maybe={2} declined={1} seats={6} />);
    expect(screen.getByText("2 of 6 seats open")).toBeInTheDocument();
    rerender(<GameNightRsvpTile going={7} maybe={0} declined={0} seats={6} />);
    expect(screen.getByText("Over by 1: 7 going, 6 seats")).toBeInTheDocument();
  });
});
describe("ScoreHistorySparkRow", () => {
  it("writes the scores and the latest", () => {
    render(<ScoreHistorySparkRow name="Asha" history={[3, 10, 18, 30]} />);
    expect(screen.getByRole("img", { name: "Asha scores by round: 3, 10, 18, 30" })).toBeInTheDocument();
    expect(screen.getByText("Now 30")).toBeInTheDocument();
  });
  it("handles empty and single histories", () => {
    const { rerender } = render(<ScoreHistorySparkRow name="Asha" history={[]} />);
    expect(screen.getByText("Now 0")).toBeInTheDocument();
    rerender(<ScoreHistorySparkRow name="Asha" history={[5]} />);
    expect(screen.getByText("Now 5")).toBeInTheDocument();
  });
});
describe("SnackRunVoteRow", () => {
  it("votes and says it", () => {
    const f = vi.fn();
    const { rerender } = render(<SnackRunVoteRow option="Pizza" votes={1} onVote={f} />);
    expect(screen.getByText("1 vote")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button"));
    expect(f).toHaveBeenCalled();
    rerender(<SnackRunVoteRow option="Pizza" votes={3} voted onVote={f} />);
    expect(screen.getByRole("button")).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("Voted")).toBeInTheDocument();
  });
});
describe("HostRotationTile", () => {
  it("shows host and swaps", () => {
    const f = vi.fn();
    render(<HostRotationTile next="Mei" date="Fri" last="Ravi" onSwap={f} />);
    expect(screen.getByText("Fri \u00b7 Last: Ravi")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Swap host" }));
    expect(f).toHaveBeenCalled();
  });
});
describe("NightHighlightCard", () => {
  it("shows award and player", () => {
    render(<NightHighlightCard award="Comeback of the night" player="Ravi" detail="From last to second." />);
    expect(screen.getByText("Comeback of the night")).toBeInTheDocument();
    expect(screen.getByText("Ravi")).toBeInTheDocument();
  });
});
describe("LateArrivalNoticeRow", () => {
  it("pluralizes and dismisses", () => {
    const f = vi.fn();
    const { rerender } = render(<LateArrivalNoticeRow name="Mei" minutes={15} onDismiss={f} />);
    expect(screen.getByRole("status")).toHaveTextContent("Mei is running about 15 minutes late");
    fireEvent.click(screen.getByRole("button", { name: "Dismiss notice for Mei" }));
    expect(f).toHaveBeenCalled();
    rerender(<LateArrivalNoticeRow name="Mei" minutes={1} />);
    expect(screen.getByRole("status")).toHaveTextContent("1 minute late");
  });
});
