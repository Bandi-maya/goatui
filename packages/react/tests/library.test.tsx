import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ShelfSpineTile } from "../src/components/shelf-spine-tile";
import { BookClubMeetingCard } from "../src/components/book-club-meeting-card";
import { HoldQueueRow } from "../src/components/hold-queue-row";
import { ReviewSnippetRow } from "../src/components/review-snippet-row";
import { ReadingListShareRow } from "../src/components/reading-list-share-row";
import { LibraryBranchRow } from "../src/components/library-branch-row";
import { SeriesOrderTile } from "../src/components/series-order-tile";
import { LendingHistoryRow } from "../src/components/lending-history-row";
import { FineNoticeRow } from "../src/components/fine-notice-row";
import { InterlibraryLoanRow } from "../src/components/interlibrary-loan-row";
import { FormatAvailabilityRow } from "../src/components/format-availability-row";
import { ReadingChallengeTile } from "../src/components/reading-challenge-tile";

describe("ShelfSpineTile", () => {
  it("spine label", () => {
    render(<ShelfSpineTile />);
    expect(screen.getByRole("img", { name: "Tides of Glass by Iris Vane, 342 pages" })).toBeInTheDocument();
  });
});

describe("BookClubMeetingCard", () => {
  it("rsvp toggles", () => {
    const onRsvp = vi.fn();
    render(<BookClubMeetingCard onRsvp={onRsvp} />);
    fireEvent.click(screen.getByRole("button", { name: "Going" }));
    expect(onRsvp).toHaveBeenCalledWith(true);
    expect(screen.getByText("A Lantern in the Stacks")).toBeInTheDocument();
  });
});

describe("HoldQueueRow", () => {
  it("position and wait", () => {
    render(<HoldQueueRow />);
    expect(screen.getByText("#3")).toBeInTheDocument();
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "3");
    expect(screen.getByText(/about 3 weeks/)).toBeInTheDocument();
  });
});

describe("ReviewSnippetRow", () => {
  it("stars and snippet", () => {
    render(<ReviewSnippetRow />);
    expect(screen.getByRole("img", { name: "4 out of 5 stars" })).toBeInTheDocument();
    expect(screen.getByText(/Quiet, precise/)).toBeInTheDocument();
    expect(screen.getByText("23 helpful")).toBeInTheDocument();
  });
});

describe("ReadingListShareRow", () => {
  it("share copies link", () => {
    const onShare = vi.fn();
    render(<ReadingListShareRow onShare={onShare} />);
    fireEvent.click(screen.getByRole("button", { name: "Share" }));
    expect(onShare).toHaveBeenCalled();
    expect(screen.getByRole("button", { name: /Link copied/ })).toBeInTheDocument();
  });
});

describe("LibraryBranchRow", () => {
  it("radio select", () => {
    const onSelect = vi.fn();
    render(<LibraryBranchRow onSelect={onSelect} />);
    fireEvent.click(screen.getByRole("radio"));
    expect(onSelect).toHaveBeenCalled();
    expect(screen.getByText(/Open now/)).toBeInTheDocument();
  });
});

describe("SeriesOrderTile", () => {
  it("series position", () => {
    render(<SeriesOrderTile />);
    expect(screen.getByText("Book 2 of 5")).toBeInTheDocument();
    expect(screen.getByText("The Meridian Cycle")).toBeInTheDocument();
  });
});

describe("LendingHistoryRow", () => {
  it("borrower and due date; overdue tone", () => {
    const { rerender } = render(<LendingHistoryRow />);
    expect(screen.getByText(/Lent to Theo Ashwell/)).toBeInTheDocument();
    expect(screen.getByText("Due back")).toBeInTheDocument();
    rerender(<LendingHistoryRow overdue />);
    expect(screen.getByText("Overdue")).toBeInTheDocument();
  });
});

describe("FineNoticeRow", () => {
  it("fine amount and pay", () => {
    const onPay = vi.fn();
    render(<FineNoticeRow onPay={onPay} />);
    expect(screen.getByText(/6 days overdue/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Pay ₹60" }));
    expect(onPay).toHaveBeenCalled();
  });
});

describe("InterlibraryLoanRow", () => {
  it("source and status", () => {
    render(<InterlibraryLoanRow />);
    expect(screen.getByText(/Northgate District Network/)).toBeInTheDocument();
    expect(screen.getByText("In transit")).toBeInTheDocument();
  });
});

describe("FormatAvailabilityRow", () => {
  it("four formats", () => {
    render(<FormatAvailabilityRow />);
    expect(screen.getByText("Hardcover")).toBeInTheDocument();
    expect(screen.getByText("Audiobook")).toBeInTheDocument();
    expect(screen.getAllByText("on shelf")).toHaveLength(2);
  });
});

describe("ReadingChallengeTile", () => {
  it("prompts with done count", () => {
    render(<ReadingChallengeTile />);
    expect(screen.getByText("3 of 5")).toBeInTheDocument();
    expect(screen.getByText("A mystery set by the sea")).toBeInTheDocument();
  });
});
