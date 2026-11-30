import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { FixtureCard, StandingsTable, KnockoutBracket, PlayerStatRow, LiveScoreStrip, FixtureList, LineupPitch, PlayByPlayFeed, TeamFormChips, GameClock, WinProbabilityBar } from "../src";

describe("sports family", () => {
  it("FixtureCard shows status and winner", () => {
    render(<FixtureCard home={{ name: "Reds", score: 2 }} away={{ name: "Blues", score: 1 }} state="final" />);
    expect(screen.getByText("Full time")).toBeTruthy();
    expect(screen.getByText("Reds").className).toContain("font-semibold");
  });
  it("StandingsTable sorts by points and marks zones", () => {
    render(<StandingsTable qualify={1} rows={[{ id: "a", team: "Alpha", played: 2, won: 0, drawn: 1, lost: 1, gf: 1, ga: 3 }, { id: "b", team: "Beta", played: 2, won: 2, drawn: 0, lost: 0, gf: 4, ga: 0 }]} />);
    const rows = screen.getAllByRole("row");
    expect(rows[1].textContent).toContain("Beta");
    expect(rows[1].textContent).toContain("Qualifies");
    expect(rows[1].textContent).toContain("6");
  });
  it("KnockoutBracket marks winner and unfilled slots", () => {
    const fn = vi.fn();
    render(<KnockoutBracket onMatchSelect={fn} rounds={[{ name: "Final", matches: [{ id: "f", a: { name: "Reds", score: 3 }, b: { name: "Blues", score: 1 } }, { id: "g" }] }]} />);
    expect(screen.getByText("(winner)")).toBeTruthy();
    expect(screen.getAllByText("To be decided").length).toBe(2);
    fireEvent.click(screen.getByText("Reds"));
    expect(fn).toHaveBeenCalledWith("f");
  });
  it("PlayerStatRow lists stats", () => {
    render(<PlayerStatRow name="Sam Ode" position="FW" number={9} stats={[{ label: "Goals", value: 12, share: 1 }]} />);
    expect(screen.getByText("12")).toBeTruthy();
  });
  it("LiveScoreStrip selects a game", () => {
    const fn = vi.fn();
    render(<LiveScoreStrip onGameSelect={fn} games={[{ id: "1", home: "Reds", away: "Blues", homeScore: 1, awayScore: 0, status: "67'", live: true }]} />);
    fireEvent.click(screen.getByText("Reds"));
    expect(fn).toHaveBeenCalledWith("1");
  });
  it("FixtureList filters by team", () => {
    render(<FixtureList team="Reds" fixtures={[{ id: "1", day: "Sat", time: "15:00", home: "Reds", away: "Blues" }, { id: "2", day: "Sat", time: "17:00", home: "Greens", away: "Blues" }]} />);
    expect(screen.queryByText("Greens")).toBeNull();
    expect(screen.getByText("15:00")).toBeTruthy();
  });
  it("LineupPitch selects a player", () => {
    const fn = vi.fn();
    render(<LineupPitch onPlayerSelect={fn} players={[{ id: "1", name: "Keeper", number: 1, line: 0, x: 0.5 }]} />);
    fireEvent.click(screen.getByRole("button", { name: "Keeper, number 1" }));
    expect(fn).toHaveBeenCalledWith("1");
  });
  it("PlayByPlayFeed filters by kind", () => {
    render(<PlayByPlayFeed events={[{ id: "1", minute: "12'", kind: "goal", text: "Scores" }, { id: "2", minute: "20'", kind: "card", text: "Yellow" }]} />);
    fireEvent.click(screen.getByRole("button", { name: "Goal" }));
    expect(screen.queryByText("Yellow")).toBeNull();
  });
  it("TeamFormChips describes form", () => {
    render(<TeamFormChips recent={["W", "D", "L"]} />);
    expect(screen.getByLabelText(/Win, Draw, Loss/)).toBeTruthy();
  });
  it("GameClock ticks while running", () => {
    vi.useFakeTimers();
    const fn = vi.fn();
    render(<GameClock seconds={59} running onTick={fn} />);
    act(() => { vi.advanceTimersByTime(1000); });
    expect(fn).toHaveBeenCalledWith(60);
    expect(screen.getByRole("timer").getAttribute("aria-label")).toContain("1 minutes 0 seconds");
    vi.useRealTimers();
  });
  it("WinProbabilityBar normalises to 100", () => {
    render(<WinProbabilityBar home="Reds" away="Blues" homeWin={1} draw={1} awayWin={1} />);
    expect(screen.getByRole("img").getAttribute("aria-label")).toContain("Blues 34 percent");
  });
});
