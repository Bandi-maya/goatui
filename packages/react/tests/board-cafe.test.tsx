import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { GameLibraryShelfRow, PlayerCountPlaytimeChip, RulesExplainerNoteRow, ExpansionOwnedBadgeRow, NewcomerFriendlyTagChip, GameBoxConditionRow, PieceCountRow, TableTimeFeeTile, WishlistGameRow, TeachTimeChip, ShelfSlotTag, DemoTableTile } from "../src";

describe("GameLibraryShelfRow", () => {
  it("says On shelf or At a table and borrows", () => {
    const f = vi.fn();
    const { rerender } = render(<GameLibraryShelfRow game="Catan" detail="Trading, 3 to 4 players" onShelf onBorrow={f} />);
    expect(screen.getByText("On shelf")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Take Catan to a table" }));
    expect(f).toHaveBeenCalled();
    rerender(<GameLibraryShelfRow game="Catan" onShelf={false} onBorrow={f} />);
    expect(screen.getByText("At a table")).toBeInTheDocument();
    expect(screen.queryByRole("button")).toBeNull();
  });
});
describe("PlayerCountPlaytimeChip", () => {
  it("writes players and minutes", () => {
    const { rerender } = render(<PlayerCountPlaytimeChip minPlayers={2} maxPlayers={4} minutes={45} />);
    expect(screen.getByText("2 to 4 players \u00b7 45 min")).toBeInTheDocument();
    rerender(<PlayerCountPlaytimeChip minPlayers={2} maxPlayers={2} minutes={20} />);
    expect(screen.getByText("2 players \u00b7 20 min")).toBeInTheDocument();
    rerender(<PlayerCountPlaytimeChip minPlayers={1} maxPlayers={1} minutes={30} />);
    expect(screen.getByText("1 player \u00b7 30 min")).toBeInTheDocument();
  });
});
describe("RulesExplainerNoteRow", () => {
  it("shows topic, note and source", () => {
    render(<RulesExplainerNoteRow topic="Trading" note="Trade only on your own turn." source="Rulebook p. 6" />);
    expect(screen.getByText("Trading")).toBeInTheDocument();
    expect(screen.getByText("Trade only on your own turn.")).toBeInTheDocument();
    expect(screen.getByText("Rulebook p. 6")).toBeInTheDocument();
  });
});
describe("ExpansionOwnedBadgeRow", () => {
  it("says Owned or Not owned", () => {
    const { rerender } = render(<ExpansionOwnedBadgeRow expansion="Seafarers" baseGame="Catan" owned />);
    expect(screen.getByText("Owned")).toBeInTheDocument();
    expect(screen.getByText("Needs Catan")).toBeInTheDocument();
    rerender(<ExpansionOwnedBadgeRow expansion="Seafarers" baseGame="Catan" owned={false} />);
    expect(screen.getByText("Not owned")).toBeInTheDocument();
  });
});
describe("NewcomerFriendlyTagChip", () => {
  it("writes both states", () => {
    const { rerender } = render(<NewcomerFriendlyTagChip friendly />);
    expect(screen.getByText("Newcomer friendly")).toBeInTheDocument();
    rerender(<NewcomerFriendlyTagChip friendly={false} />);
    expect(screen.getByText("For experienced players")).toBeInTheDocument();
  });
});
describe("GameBoxConditionRow", () => {
  it("writes each grade", () => {
    const { rerender } = render(<GameBoxConditionRow game="Azul" condition="mint" note="Sealed" />);
    expect(screen.getByText("Mint")).toBeInTheDocument();
    rerender(<GameBoxConditionRow game="Azul" condition="good" />);
    expect(screen.getByText("Good")).toBeInTheDocument();
    rerender(<GameBoxConditionRow game="Azul" condition="worn" />);
    expect(screen.getByText("Worn")).toBeInTheDocument();
  });
});
describe("PieceCountRow", () => {
  it("says Complete or Missing N", () => {
    const { rerender } = render(<PieceCountRow game="Azul" counted={118} expected={120} />);
    expect(screen.getByText("Missing 2")).toBeInTheDocument();
    expect(screen.getByText("118 of 120 pieces counted")).toBeInTheDocument();
    rerender(<PieceCountRow game="Azul" counted={120} expected={120} />);
    expect(screen.getByText("Complete")).toBeInTheDocument();
    rerender(<PieceCountRow game="Azul" counted={130} expected={120} />);
    expect(screen.getByText("Complete")).toBeInTheDocument();
  });
});
describe("TableTimeFeeTile", () => {
  it("shows the passed-in total", () => {
    render(<TableTimeFeeTile rate="$3 per hour" hours="3 h" total="$9.00" />);
    expect(screen.getByText("$9.00")).toBeInTheDocument();
    expect(screen.getByText("3 h at $3 per hour")).toBeInTheDocument();
  });
});
describe("WishlistGameRow", () => {
  it("writes the count and adds", () => {
    const f = vi.fn();
    const { rerender } = render(<WishlistGameRow game="Wingspan" wantedBy={3} onAdd={f} />);
    expect(screen.getByText("Wanted by 3 players")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Add Wingspan to the shelf" }));
    expect(f).toHaveBeenCalled();
    rerender(<WishlistGameRow game="Wingspan" wantedBy={1} />);
    expect(screen.getByText("Wanted by 1 player")).toBeInTheDocument();
  });
});
describe("TeachTimeChip", () => {
  it("writes quick or normal", () => {
    const { rerender } = render(<TeachTimeChip minutes={5} />);
    expect(screen.getByText("Quick to teach, 5 min")).toBeInTheDocument();
    rerender(<TeachTimeChip minutes={20} />);
    expect(screen.getByText("Teach time 20 min")).toBeInTheDocument();
  });
});
describe("ShelfSlotTag", () => {
  it("writes shelf and slot", () => {
    render(<ShelfSlotTag shelf="B" slotNumber={4} />);
    expect(screen.getByText("Shelf B, slot 4")).toBeInTheDocument();
  });
});
describe("DemoTableTile", () => {
  it("shows seats and joins", () => {
    const f = vi.fn();
    const { rerender } = render(<DemoTableTile game="Wingspan" table="2" seats={4} seatsOpen={2} startsAt="7 pm" onJoin={f} />);
    expect(screen.getByText("2 of 4 seats open \u00b7 7 pm")).toBeInTheDocument();
    expect(screen.getByText("Demo table 2")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Join demo of Wingspan" }));
    expect(f).toHaveBeenCalled();
    rerender(<DemoTableTile game="Wingspan" table="2" seats={4} seatsOpen={0} onJoin={f} />);
    expect(screen.getByText("Full")).toBeInTheDocument();
    expect(screen.queryByRole("button")).toBeNull();
  });
});
