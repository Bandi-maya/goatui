import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { FlipCardProgress, AnswerChoiceGroup, SpellingTiles, StarBurst, LevelCrest, JourneyNodes, ReadingShelf, TestTimerRing, ParentSummaryCard, AvatarPicker, StickerBook, DailyChest } from "../src";

describe("kids family", () => {
  it("FlipCardProgress flips and steps", () => {
    const fn = vi.fn();
    render(<FlipCardProgress onIndexChange={fn} cards={[{ id: "1", front: "Cat", back: "Gato" }, { id: "2", front: "Dog", back: "Perro" }]} />);
    fireEvent.click(screen.getByRole("button", { name: "Show the answer" }));
    expect(screen.getByRole("button", { name: "Show the word" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Next card" }));
    expect(fn).toHaveBeenCalledWith(1);
    expect(screen.getByLabelText("Card 2 of 2")).toBeTruthy();
  });
  it("AnswerChoiceGroup marks wrong then right", () => {
    const fn = vi.fn();
    render(<AnswerChoiceGroup onResult={fn} correctId="b" choices={[{ id: "a", label: "Red" }, { id: "b", label: "Blue" }]} />);
    fireEvent.click(screen.getByRole("button", { name: "Red" }));
    expect(screen.getByRole("status").textContent).toContain("Try again");
    fireEvent.click(screen.getByRole("button", { name: "Blue" }));
    expect(screen.getByRole("status").textContent).toContain("Great job");
    expect(fn).toHaveBeenLastCalledWith("b", true);
  });
  it("SpellingTiles solves a word", () => {
    const fn = vi.fn();
    render(<SpellingTiles word="cat" onSolved={fn} />);
    for (const l of ["C", "A", "T"]) fireEvent.click(screen.getByRole("button", { name: `Letter ${l}` }));
    expect(screen.getByRole("status").textContent).toContain("You spelled cat");
    expect(fn).toHaveBeenCalled();
  });
  it("StarBurst announces on trigger", () => {
    const { rerender } = render(<StarBurst trigger={0} />);
    rerender(<StarBurst trigger={1} label="Nice!" />);
    expect(screen.getByRole("status").textContent).toBe("Nice!");
  });
  it("LevelCrest describes itself", () => {
    render(<LevelCrest level={7} title="Explorer" progress={0.4} />);
    expect(screen.getByRole("img").getAttribute("aria-label")).toBe("Level 7, Explorer, 40 percent to next");
  });
  it("JourneyNodes blocks locked nodes", () => {
    const fn = vi.fn();
    render(<JourneyNodes onNodeSelect={fn} nodes={[{ id: "a", label: "One", state: "done", stars: 3 }, { id: "b", label: "Two", state: "locked" }]} />);
    fireEvent.click(screen.getByRole("button", { name: "One, done, 3 stars" }));
    expect(fn).toHaveBeenCalledWith("a");
    expect((screen.getByRole("button", { name: "Two, locked" }) as HTMLButtonElement).disabled).toBe(true);
  });
  it("ReadingShelf counts finished books", () => {
    render(<ReadingShelf books={[{ id: "a", title: "Bears", pages: 20, pagesRead: 20 }, { id: "b", title: "Boats", pages: 30, pagesRead: 5 }]} />);
    expect(screen.getByText("1 of 2 books finished")).toBeTruthy();
  });
  it("TestTimerRing expires once", () => {
    vi.useFakeTimers();
    const fn = vi.fn();
    render(<TestTimerRing seconds={2} onExpire={fn} />);
    for (let i = 0; i < 3; i++) act(() => { vi.advanceTimersByTime(1000); });
    expect(fn).toHaveBeenCalledTimes(1);
    vi.useRealTimers();
  });
  it("ParentSummaryCard words the goal", () => {
    render(<ParentSummaryCard child={{ name: "Mia", minutes: 40, goalMinutes: 60, lessons: 8, stars: 22 }} />);
    expect(screen.getByText(/20 to go/)).toBeTruthy();
  });
  it("AvatarPicker chooses and skips locked", () => {
    const fn = vi.fn();
    render(<AvatarPicker onValueChange={fn} options={[{ id: "a", label: "Fox", symbol: "F" }, { id: "b", label: "Owl", symbol: "O" }, { id: "c", label: "Lion", symbol: "L", locked: true }]} />);
    fireEvent.click(screen.getByRole("radio", { name: "Owl" }));
    expect(fn).toHaveBeenCalledWith("b");
    expect((screen.getByRole("radio", { name: "Lion, locked" }) as HTMLButtonElement).disabled).toBe(true);
  });
  it("StickerBook counts owned", () => {
    render(<StickerBook stickers={[{ id: "a", name: "Sun", symbol: "S", owned: true }, { id: "b", name: "Moon", symbol: "M", owned: false }]} />);
    expect(screen.getByText("1 of 2 stickers")).toBeTruthy();
  });
  it("DailyChest opens when ready", () => {
    const fn = vi.fn();
    render(<DailyChest progress={1} onOpen={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Open the chest" }));
    expect(fn).toHaveBeenCalled();
  });
});
