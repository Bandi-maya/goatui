import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  GiftIdeaCard,
  RecipientChip,
  SecretSantaRevealCard,
  GiftHistoryRow,
  OccasionListRow,
  WishlistImportRow,
  SantaExclusionRow,
  WishNoteRow,
  CoupleSharedListCard,
  WishlistMergePromptRow,
  GiftFinderQuizCard,
  WishlistFreshnessNudgeRow,
} from "../src";

describe("gift & wishlist sharing components", () => {
  it("GiftIdeaCard claims and releases", () => {
    const onClaim = vi.fn();
    render(<GiftIdeaCard onClaim={onClaim} />);
    expect(screen.getByText(/nobody has claimed/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /i will get it/i }));
    expect(onClaim).toHaveBeenCalledWith(true);
    expect(screen.getByText(/you are getting this/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /release claim/i }));
    expect(onClaim).toHaveBeenCalledWith(false);
  });

  it("RecipientChip toggles selection", () => {
    render(<RecipientChip />);
    const chip = screen.getByRole("button", { name: /amma/i });
    expect(chip).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(chip);
    expect(chip).toHaveAttribute("aria-pressed", "true");
  });

  it("SecretSantaRevealCard reveals and hides the draw", () => {
    render(<SecretSantaRevealCard />);
    expect(screen.queryByText("Karthik Menon")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /reveal my person/i }));
    expect(screen.getByText("Karthik Menon")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /hide again/i }));
    expect(screen.queryByText("Karthik Menon")).not.toBeInTheDocument();
  });

  it("GiftHistoryRow lists gave and got", () => {
    render(<GiftHistoryRow />);
    expect(screen.getAllByText(/you gave/i)).toHaveLength(2);
    expect(screen.getByText(/pour-over kit/i)).toBeInTheDocument();
  });

  it("OccasionListRow flags occasions without ideas", () => {
    const onOpen = vi.fn();
    render(<OccasionListRow onOpen={onOpen} />);
    expect(screen.getByText(/no ideas yet/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /amma - birthday/i }));
    expect(onOpen).toHaveBeenCalledWith("o1");
  });

  it("WishlistImportRow gates import on a link and confirms", () => {
    const onImport = vi.fn();
    render(<WishlistImportRow onImport={onImport} />);
    expect(screen.getByRole("button", { name: /import/i })).toBeDisabled();
    fireEvent.change(screen.getByLabelText(/wishlist link/i), { target: { value: "https://example.com/list" } });
    fireEvent.click(screen.getByRole("button", { name: /import/i }));
    expect(onImport).toHaveBeenCalledWith("https://example.com/list");
    expect(screen.getByRole("status")).toHaveTextContent(/14 items found/i);
  });

  it("SantaExclusionRow removes an exclusion", () => {
    const onRemove = vi.fn();
    render(<SantaExclusionRow onRemove={onRemove} />);
    fireEvent.click(screen.getByRole("button", { name: /remove exclusion meera and arjun/i }));
    expect(onRemove).toHaveBeenCalledWith("x1");
    expect(screen.queryByText(/meera and arjun/i)).not.toBeInTheDocument();
    expect(screen.getByText(/1 exclusion active/i)).toBeInTheDocument();
  });

  it("WishNoteRow edits and saves a note", () => {
    const onSave = vi.fn();
    render(<WishNoteRow onSave={onSave} />);
    fireEvent.click(screen.getByRole("button", { name: /edit/i }));
    fireEvent.change(screen.getByLabelText(/wish note/i), { target: { value: "Size UK 9" } });
    fireEvent.click(screen.getByRole("button", { name: /save/i }));
    expect(onSave).toHaveBeenCalledWith("Size UK 9");
    expect(screen.getByText(/saved\./i)).toBeInTheDocument();
  });

  it("CoupleSharedListCard splits ownership", () => {
    render(<CoupleSharedListCard />);
    expect(screen.getByText(/meera: 9/i)).toBeInTheDocument();
    expect(screen.getByText(/arjun: 6/i)).toBeInTheDocument();
    expect(screen.getByText(/15 items together/i)).toBeInTheDocument();
  });

  it("WishlistMergePromptRow merges or keeps", () => {
    const onMerge = vi.fn();
    render(<WishlistMergePromptRow onMerge={onMerge} />);
    fireEvent.click(screen.getByRole("button", { name: /merge lists/i }));
    expect(onMerge).toHaveBeenCalled();
    expect(screen.getByRole("status")).toHaveTextContent(/merged into one list/i);
  });

  it("GiftFinderQuizCard starts the finder", () => {
    const onStart = vi.fn();
    render(<GiftFinderQuizCard onStart={onStart} />);
    fireEvent.click(screen.getByRole("button", { name: /find a gift/i }));
    expect(onStart).toHaveBeenCalled();
  });

  it("WishlistFreshnessNudgeRow keeps or removes", () => {
    const onStill = vi.fn();
    render(<WishlistFreshnessNudgeRow onStill={onStill} />);
    expect(screen.getByText(/added 8 months ago/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /still want it/i }));
    expect(onStill).toHaveBeenCalled();
    expect(screen.getByRole("status")).toHaveTextContent(/stays on your list/i);
  });
});
