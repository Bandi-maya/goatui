import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { BookProgressRow } from "../src/components/book-progress-row";
import { ReadingGoalRing } from "../src/components/reading-goal-ring";
import { ShelfStatusChips } from "../src/components/shelf-status-chips";
import { QuoteHighlightCard } from "../src/components/quote-highlight-card";
import { ClubDiscussionRow } from "../src/components/club-discussion-row";
import { ReadingSessionTile } from "../src/components/reading-session-tile";
import { SeriesOrderRow } from "../src/components/series-order-row";
import { LibraryDueChip } from "../src/components/library-due-chip";
import { AuthorFollowRow } from "../src/components/author-follow-row";

import { ReadingPaceTile } from "../src/components/reading-pace-tile";
import { AnnualBooksBars } from "../src/components/annual-books-bars";
import { StarRatingExtra2 as StarRating } from "../src/components/star-rating-extra2";

describe("BookProgressRow", () => {
  it("shows pages and percent", () => {
    render(<BookProgressRow currentPage={412} totalPages={662} />);
    expect(screen.getByText("p. 412 / 662")).toBeInTheDocument();
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "412");
  });
});

describe("ReadingGoalRing", () => {
  it("renders goal progress", () => {
    render(<ReadingGoalRing read={23} goal={40} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "23");
    expect(screen.getByText("23 of 40 books")).toBeInTheDocument();
  });
});

describe("ShelfStatusChips", () => {
  it("switches shelf", () => {
    const onChange = vi.fn();
    render(<ShelfStatusChips onChange={onChange} />);
    fireEvent.click(screen.getByRole("radio", { name: /done/i }));
    expect(onChange).toHaveBeenCalledWith("done");
  });
});

describe("QuoteHighlightCard", () => {
  it("renders quote with source", () => {
    render(<QuoteHighlightCard quote="Some passage." page={88} />);
    expect(screen.getByText(/Some passage\./)).toBeInTheDocument();
    expect(screen.getByText("p. 88")).toBeInTheDocument();
  });
});

describe("ClubDiscussionRow", () => {
  it("unread discussion is bold", () => {
    render(<ClubDiscussionRow topic="Does the framing story work?" unread />);
    expect(screen.getByText("Does the framing story work?").className).toContain("font-semibold");
  });
});

describe("ReadingSessionTile", () => {
  it("computes pages and pace; end session fires", () => {
    const onStop = vi.fn();
    render(<ReadingSessionTile startPage={388} currentPage={412} elapsedMin={30} onStop={onStop} />);
    expect(screen.getByText("48")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /end session/i }));
    expect(onStop).toHaveBeenCalled();
  });
});

describe("SeriesOrderRow", () => {
  it("current volume is highlighted", () => {
    render(<SeriesOrderRow title="Words of Radiance" status="current" />);
    expect(screen.getByText("Reading now")).toBeInTheDocument();
  });
});

describe("LibraryDueChip", () => {
  it("overdue state and renew", () => {
    const onRenew = vi.fn();
    render(<LibraryDueChip daysLeft={-2} onRenew={onRenew} />);
    expect(screen.getByText("2d overdue")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /renew/i }));
    expect(onRenew).toHaveBeenCalled();
  });
});

describe("AuthorFollowRow", () => {
  it("follow toggle", () => {
    const onFollowingChange = vi.fn();
    render(<AuthorFollowRow author="Patrick Rothfuss" onFollowingChange={onFollowingChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Follow" }));
    expect(onFollowingChange).toHaveBeenCalledWith(true);
  });
});

describe("StarRating", () => {
  it("keyboard adjusts by half steps", () => {
    const onChange = vi.fn();
    render(<StarRating defaultValue={3} onChange={onChange} />);
    const slider = screen.getByRole("slider");
    fireEvent.keyDown(slider, { key: "ArrowRight" });
    expect(onChange).toHaveBeenCalledWith(3.5);
    expect(slider).toHaveAttribute("aria-valuenow", "3.5");
  });
});

describe("ReadingPaceTile", () => {
  it("forecasts finish date", () => {
    render(<ReadingPaceTile pagesLeft={250} pagesPerDay={28} />);
    expect(screen.getByText("28")).toBeInTheDocument();
    expect(screen.getByText(/finish around/)).toBeInTheDocument();
  });
});

describe("AnnualBooksBars", () => {
  it("totals the year", () => {
    render(<AnnualBooksBars />);
    expect(screen.getByText("23 finished")).toBeInTheDocument();
    expect(screen.getByRole("img")).toBeInTheDocument();
  });
});
