import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { TripDayCard, PlaceVisitedPinRow, TripExpenseSplitRow, TravelBuddyChips, SouvenirWishlistRow, TripStatsTile, MemoryOnThisDayCard, AlbumInviteRow, TripMoodRatingRow, TripJournalEntryRow, TripBudgetBarHx as TripBudgetBar, TripCountdownTileHx as TripCountdownTile} from "../src";

describe("TripDayCard", () => {
  it("shows weather as a word and opens", () => {
    const f = vi.fn();
    render(<TripDayCard day={3} date="Jun 4" title="Lisbon" weather="Sunny" temp="24 C" onOpen={f} />);
    expect(screen.getByText("Sunny \u00b7 24 C")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Open day 3, Lisbon" }));
    expect(f).toHaveBeenCalled();
  });
});
describe("PlaceVisitedPinRow", () => {
  it("renders and opens", () => {
    const f = vi.fn();
    render(<PlaceVisitedPinRow place="Sintra" region="Portugal" date="Jun 5" onOpen={f} />);
    fireEvent.click(screen.getByRole("button", { name: "Open Sintra" }));
    expect(f).toHaveBeenCalled();
    expect(screen.getByText("Portugal")).toBeInTheDocument();
  });
});
describe("TripExpenseSplitRow", () => {
  it("shows payer, total and share", () => {
    render(<TripExpenseSplitRow title="Dinner" paidBy="Asha" total="$84.00" share="$28.00" people={3} date="Jun 4" />);
    expect(screen.getByText("Paid by Asha \u00b7 Jun 4")).toBeInTheDocument();
    expect(screen.getByText("$28.00 x 3")).toBeInTheDocument();
  });
});
describe("TravelBuddyChips", () => {
  it("lists buddies and removes", () => {
    const f = vi.fn();
    render(<TravelBuddyChips buddies={[{ id: "1", name: "Asha" }, { id: "2", name: "Ravi" }]} onRemove={f} />);
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    fireEvent.click(screen.getByRole("button", { name: "Remove Ravi" }));
    expect(f).toHaveBeenCalledWith("2");
  });
});
describe("SouvenirWishlistRow", () => {
  it("toggles bought and says it", () => {
    const f = vi.fn();
    const { rerender } = render(<SouvenirWishlistRow item="Azulejo tile" forWho="Mom" budget="$15" bought={false} onBoughtChange={f} />);
    expect(screen.getByText("To buy")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("checkbox", { name: "Azulejo tile, bought" }));
    expect(f).toHaveBeenCalledWith(true);
    rerender(<SouvenirWishlistRow item="Azulejo tile" bought onBoughtChange={f} />);
    expect(screen.getByText("Bought")).toBeInTheDocument();
  });
});
describe("TripStatsTile", () => {
  it("pluralizes", () => {
    const { rerender } = render(<TripStatsTile distance="2,340" countries={3} days={9} />);
    expect(screen.getByText("Countries")).toBeInTheDocument();
    expect(screen.getByText("Days")).toBeInTheDocument();
    rerender(<TripStatsTile distance="80" countries={1} days={1} />);
    expect(screen.getByText("Country")).toBeInTheDocument();
    expect(screen.getByText("Day")).toBeInTheDocument();
  });
});
describe("MemoryOnThisDayCard", () => {
  it("opens and shares", () => {
    const o = vi.fn(); const s = vi.fn();
    render(<MemoryOnThisDayCard ago="3 years ago" title="Sunset in Lisbon" onOpen={o} onShare={s} />);
    fireEvent.click(screen.getByRole("button", { name: "Open memory: Sunset in Lisbon" }));
    fireEvent.click(screen.getByRole("button", { name: "Share memory: Sunset in Lisbon" }));
    expect(o).toHaveBeenCalled(); expect(s).toHaveBeenCalled();
  });
});
describe("AlbumInviteRow", () => {
  it("joins and declines", () => {
    const a = vi.fn(); const d = vi.fn();
    render(<AlbumInviteRow album="Portugal 2026" from="Asha" photos={120} onAccept={a} onDecline={d} />);
    expect(screen.getByText("Asha invited you \u00b7 120 photos")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Join Portugal 2026" }));
    fireEvent.click(screen.getByRole("button", { name: "Decline Portugal 2026" }));
    expect(a).toHaveBeenCalled(); expect(d).toHaveBeenCalled();
  });
});
describe("TripMoodRatingRow", () => {
  it("picks a mood and words it", () => {
    const f = vi.fn();
    const { rerender } = render(<TripMoodRatingRow subject="Day 3" value={0} onValueChange={f} />);
    expect(screen.getByText("Not rated")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("radio", { name: "Great" }));
    expect(f).toHaveBeenCalledWith(5);
    rerender(<TripMoodRatingRow subject="Day 3" value={4} onValueChange={f} />);
    expect(screen.getByRole("radio", { name: "Good" })).toHaveAttribute("aria-checked", "true");
  });
});
describe("TripJournalEntryRow", () => {
  it("is a button with onOpen and a div otherwise", () => {
    const f = vi.fn();
    const { rerender } = render(<TripJournalEntryRow date="Jun 4" title="Tram 28" excerpt="Crowded and lovely." words={240} onOpen={f} />);
    fireEvent.click(screen.getByRole("button", { name: "Open entry: Tram 28, Jun 4" }));
    expect(f).toHaveBeenCalled();
    expect(screen.getByText("240 words")).toBeInTheDocument();
    rerender(<TripJournalEntryRow date="Jun 4" title="Tram 28" />);
    expect(screen.queryByRole("button")).toBeNull();
  });
});
describe("TripBudgetBar", () => {
  it("says left and over in words", () => {
    const { rerender } = render(<TripBudgetBar spent={800} budget={2000} />);
    expect(screen.getByText("$1,200 left")).toBeInTheDocument();
    rerender(<TripBudgetBar spent={2300} budget={2000} />);
    expect(screen.getByText("Over budget by $300")).toBeInTheDocument();
    expect(screen.getByRole("meter")).toHaveAttribute("aria-valuetext", "$2,300 of $2,000, over budget");
  });
});
describe("TripCountdownTile", () => {
  it("counts and handles one day and departed", () => {
    const { rerender } = render(<TripCountdownTile destination="Kyoto" days={12} />);
    expect(screen.getByText("days to go")).toBeInTheDocument();
    rerender(<TripCountdownTile destination="Kyoto" days={1} />);
    expect(screen.getByText("day to go")).toBeInTheDocument();
    rerender(<TripCountdownTile destination="Kyoto" days={0} />);
    expect(screen.getByText("Departed")).toBeInTheDocument();
  });
});
