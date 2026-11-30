import { describe, expect, it, vi } from "vitest";
import { createRef } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { StickyNote } from "../src/components/sticky-note";
import { CaseFile } from "../src/components/case-file";
import { ProfileTileCard } from "../src/components/profile-tile-card";
import { ProductCard } from "../src/components/product-card";
import { MoviePoster } from "../src/components/movie-poster";
import { TransitPass } from "../src/components/transit-pass";
import { PodcastEpisode } from "../src/components/podcast-episode";

describe("StickyNote", () => {
  it("toggles pin and forwards ref", () => {
    const ref = createRef<HTMLDivElement>();
    const onPinnedChange = vi.fn();
    render(<StickyNote ref={ref} signature="J" onPinnedChange={onPinnedChange}>Frames</StickyNote>);
    expect(ref.current).toHaveAttribute("data-pinned", "true");
    fireEvent.click(screen.getByRole("button", { name: "Unpin note" }));
    expect(onPinnedChange).toHaveBeenCalledWith(false);
    expect(ref.current).toHaveAttribute("data-pinned", "false");
  });
});

describe("CaseFile", () => {
  it("opens and closes", () => {
    const onOpenChange = vi.fn();
    render(<CaseFile title="Nightjar" tab="N-041" papers={[{ title: "Survey", body: "x" }]} onOpenChange={onOpenChange} />);
    const cover = screen.getByRole("button", { expanded: false });
    fireEvent.click(cover);
    expect(onOpenChange).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { expanded: true })).toBeInTheDocument();
  });
});

describe("ProfileTileCard", () => {
  it("follows and derives initials", () => {
    const onFollowingChange = vi.fn();
    render(<ProfileTileCard name="Mara Voss" availableLabel="Available now" onFollowingChange={onFollowingChange} />);
    expect(screen.getByText("MV")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Available now" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Follow" }));
    expect(onFollowingChange).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Following" })).toHaveAttribute("aria-pressed", "true");
  });
});

describe("ProductCard", () => {
  const colors = [{ name: "Bone", swatchClassName: "bg-secondary" }, { name: "Moss", swatchClassName: "bg-primary" }];
  it("requires a size before adding", () => {
    const onAddToBag = vi.fn();
    render(<ProductCard title="Court Low" price="$128" colors={colors} sizes={[7, 8]} onAddToBag={onAddToBag} />);
    const add = screen.getByRole("button", { name: "Pick a size" });
    expect(add).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Moss" }));
    fireEvent.click(screen.getByRole("button", { name: "8" }));
    fireEvent.click(screen.getByRole("button", { name: /Add to bag/ }));
    expect(onAddToBag).toHaveBeenCalledWith({ color: colors[1], size: 8 });
    expect(screen.getByRole("button", { name: "In your bag" })).toBeInTheDocument();
  });
});

describe("MoviePoster", () => {
  it("toggles the watchlist", () => {
    render(<MoviePoster title="The Long Quiet" rating="8.2" />);
    fireEvent.click(screen.getByRole("button", { name: "Add to watchlist" }));
    expect(screen.getByRole("button", { name: "In watchlist" })).toHaveAttribute("aria-pressed", "true");
  });
});

describe("TransitPass", () => {
  it("flips to balance and deducts a ride", () => {
    const onRide = vi.fn();
    render(<TransitPass operator="Citylink" holder="Jamie Lane" number="0417" balance={100} fare={42.5} onRide={onRide} />);
    fireEvent.click(screen.getByRole("button", { name: "Balance" }));
    fireEvent.click(screen.getByRole("button", { name: /Take a ride/ }));
    expect(onRide).toHaveBeenCalledWith(57.5);
    expect(screen.getByText("$57.50")).toBeInTheDocument();
  });
});

describe("PodcastEpisode", () => {
  it("plays and jumps to a chapter", () => {
    const onSeek = vi.fn();
    render(<PodcastEpisode show="Field Notes" title="How maps lie" duration={372} chapters={[{ title: "Fieldwork", at: 296 }]} onSeek={onSeek} />);
    fireEvent.click(screen.getByRole("button", { name: "Play" }));
    expect(screen.getByRole("button", { name: "Pause" })).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(screen.getByRole("button", { name: /Fieldwork/ }));
    expect(onSeek).toHaveBeenCalledWith(296);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "296");
  });
});
