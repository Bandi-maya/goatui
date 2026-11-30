import { afterEach, describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { GameLeaderboardRow } from "../src/components/game-leaderboard-row";
import { PlayerStatCard } from "../src/components/player-stat-card";
import { MatchResultCard } from "../src/components/match-result-card";
import { TournamentBracketNode } from "../src/components/tournament-bracket-node";
import { AchievementUnlockToast } from "../src/components/achievement-unlock-toast";
import { MatchmakingQueueCard } from "../src/components/matchmaking-queue-card";

afterEach(() => vi.useRealTimers());

describe("GameLeaderboardRow", () => {
  it("words the rank change", () => {
    const { rerender } = render(<GameLeaderboardRow rank={2} name="Ash" score={12500} change={3} you />);
    expect(screen.getByRole("group", { name: "Rank 2, Ash (you), 12,500 points, up 3" })).toBeInTheDocument();
    rerender(<GameLeaderboardRow rank={5} name="Ben" score={900} change={-2} />);
    expect(screen.getByRole("group", { name: "Rank 5, Ben, 900 points, down 2" })).toBeInTheDocument();
    rerender(<GameLeaderboardRow rank={5} name="Ben" score={900} />);
    expect(screen.getByRole("group", { name: /no change/ })).toBeInTheDocument();
  });
});

describe("PlayerStatCard", () => {
  it("lists stats in a definition list", () => {
    render(<PlayerStatCard name="Ash" level={42} rank="Diamond II" stats={[{ label: "K/D", value: "1.8" }]} />);
    expect(screen.getByText("K/D").tagName).toBe("DT");
    expect(screen.getByText("Level 42 · Diamond II")).toBeInTheDocument();
  });
});

describe("MatchResultCard", () => {
  it("marks the winner and draws", () => {
    const { rerender } = render(<MatchResultCard home={{ name: "Red", score: 13 }} away={{ name: "Blue", score: 9 }} stage="Grand final" />);
    expect(screen.getByText("Winner")).toBeInTheDocument();
    expect(screen.getByText("Grand final · Final")).toBeInTheDocument();
    rerender(<MatchResultCard home={{ name: "Red", score: 1 }} away={{ name: "Blue", score: 1 }} />);
    expect(screen.queryByText("Winner")).toBeNull();
    expect(screen.getByText("Draw")).toBeInTheDocument();
  });
});

describe("TournamentBracketNode", () => {
  it("marks who advances in a final", () => {
    render(<TournamentBracketNode round="Semi" status="final" top={{ name: "Red", score: 2 }} bottom={{ name: "Blue", score: 1 }} />);
    expect(screen.getByText("Advances")).toBeInTheDocument();
    expect(screen.getByText("Final")).toBeInTheDocument();
  });
  it("is a button only when selectable", () => {
    const onSelect = vi.fn();
    const { rerender } = render(<TournamentBracketNode top={{ name: "A" }} bottom={{ name: "B" }} />);
    expect(screen.queryByRole("button")).toBeNull();
    rerender(<TournamentBracketNode top={{ name: "A" }} bottom={{ name: "B" }} onSelect={onSelect} />);
    fireEvent.click(screen.getByRole("button"));
    expect(onSelect).toHaveBeenCalled();
  });
});

describe("AchievementUnlockToast", () => {
  it("announces with rarity, dismisses by button", () => {
    const onDismiss = vi.fn();
    render(<AchievementUnlockToast title="First blood" rarity="rare" duration={0} onDismiss={onDismiss} />);
    expect(screen.getByRole("status")).toHaveTextContent("Achievement unlocked · Rare");
    fireEvent.click(screen.getByRole("button", { name: "Dismiss achievement" }));
    expect(onDismiss).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("status")).toBeNull();
  });
  it("closes itself after the duration", () => {
    vi.useFakeTimers();
    const onDismiss = vi.fn();
    render(<AchievementUnlockToast title="First blood" duration={3000} onDismiss={onDismiss} />);
    act(() => { vi.advanceTimersByTime(2900); });
    expect(screen.getByRole("status")).toBeInTheDocument();
    act(() => { vi.advanceTimersByTime(200); });
    expect(screen.queryByRole("status")).toBeNull();
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });
});

describe("MatchmakingQueueCard", () => {
  it("shows the right buttons for each state", () => {
    const onStart = vi.fn(); const onCancel = vi.fn(); const onAccept = vi.fn();
    const { rerender } = render(<MatchmakingQueueCard mode="Ranked 5v5" state="idle" onStart={onStart} />);
    fireEvent.click(screen.getByRole("button", { name: "Find match" }));
    expect(onStart).toHaveBeenCalled();
    rerender(<MatchmakingQueueCard mode="Ranked 5v5" state="searching" elapsedSeconds={75} estimate="0:45" onCancel={onCancel} />);
    expect(screen.getByRole("status")).toHaveTextContent("Searching · 01:15");
    fireEvent.click(screen.getByRole("button", { name: "Cancel search" }));
    expect(onCancel).toHaveBeenCalled();
    rerender(<MatchmakingQueueCard mode="Ranked 5v5" state="found" onAccept={onAccept} onCancel={onCancel} />);
    expect(screen.getByRole("status")).toHaveTextContent("Match found");
    fireEvent.click(screen.getByRole("button", { name: "Accept" }));
    expect(onAccept).toHaveBeenCalled();
  });
});
