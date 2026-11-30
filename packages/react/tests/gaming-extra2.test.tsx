import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MatchScoreRow } from "../src/components/match-score-row";
import { PlayerStatlineRow } from "../src/components/player-statline-row";
import { RankTierBadge } from "../src/components/rank-tier-badge";
import { AchievementToastCard } from "../src/components/achievement-toast-card";
import { LobbySlotTile } from "../src/components/lobby-slot-tile";
import { LoadoutItemSlot } from "../src/components/loadout-item-slot";
import { BracketMatchTile } from "../src/components/bracket-match-tile";
import { SeasonPassRow } from "../src/components/season-pass-row";
import { FriendsPlayingRow } from "../src/components/friends-playing-row";
import { GameLibraryTile } from "../src/components/game-library-tile";
import { QueueReadyCard } from "../src/components/queue-ready-card";
import { ClanRosterRowExtra2 as ClanRosterRow } from "../src/components/clan-roster-row-extra2";


describe("MatchScoreRow", () => {
  it("shows live status and scores", () => {
    render(<MatchScoreRow homeScore={9} awayScore={7} status="live" />);
    expect(screen.getByText("Live")).toBeInTheDocument();
    expect(screen.getByText("9")).toBeInTheDocument();
  });
});

describe("PlayerStatlineRow", () => {
  it("renders K/D/A and ACS", () => {
    render(<PlayerStatlineRow player="TenZ" kills={21} deaths={14} assists={6} acs={268} />);
    expect(screen.getByText("TenZ")).toBeInTheDocument();
    expect(screen.getByText("268")).toBeInTheDocument();
  });
});

describe("RankTierBadge", () => {
  it("progress toward next tier", () => {
    render(<RankTierBadge tier="Gold" division="II" lp={64} nextTier="Gold I" />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "64");
    expect(screen.getByText(/36 to Gold I/)).toBeInTheDocument();
  });
});

describe("AchievementToastCard", () => {
  it("renders rarity and dismiss", () => {
    const onDismiss = vi.fn();
    render(<AchievementToastCard rarity="epic" onDismiss={onDismiss} />);
    expect(screen.getByRole("status")).toBeInTheDocument();
    fireEvent.click(screen.getByLabelText(/dismiss achievement/i));
    expect(onDismiss).toHaveBeenCalled();
  });
});

describe("LobbySlotTile", () => {
  it("empty slot invites; filled slot readies", () => {
    const onInvite = vi.fn();
    const { rerender } = render(<LobbySlotTile onInvite={onInvite} />);
    fireEvent.click(screen.getByRole("button", { name: /invite/i }));
    expect(onInvite).toHaveBeenCalled();
    rerender(<LobbySlotTile player="TenZ" ready />);
    expect(screen.getByText("Ready")).toBeInTheDocument();
  });
});

describe("LoadoutItemSlot", () => {
  it("equipped state", () => {
    render(<LoadoutItemSlot item="Vandal" equipped />);
    expect(screen.getByRole("button")).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("Equipped")).toBeInTheDocument();
  });
});

describe("BracketMatchTile", () => {
  it("winner is marked", () => {
    render(<BracketMatchTile topScore={2} bottomScore={1} />);
    expect(screen.getAllByLabelText("Winner")).toHaveLength(1);
    expect(screen.getByText("Semifinal")).toBeInTheDocument();
  });
});

describe("SeasonPassRow", () => {
  it("XP progress and rewards", () => {
    render(<SeasonPassRow level={27} xp={4200} xpToNext={6000} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "4200");
    expect(screen.getByText("Premium")).toBeInTheDocument();
  });
});

describe("FriendsPlayingRow", () => {
  it("join fires", () => {
    const onJoin = vi.fn();
    render(<FriendsPlayingRow friend="shroud" onJoin={onJoin} />);
    fireEvent.click(screen.getByRole("button", { name: "Join" }));
    expect(onJoin).toHaveBeenCalled();
  });
});

describe("GameLibraryTile", () => {
  it("playtime and install state", () => {
    render(<GameLibraryTile playtimeHrs={214} installed />);
    expect(screen.getByText("214 hrs")).toBeInTheDocument();
    expect(screen.getByText("Installed")).toBeInTheDocument();
  });
});

describe("QueueReadyCard", () => {
  it("accept and decline fire", () => {
    const onAccept = vi.fn();
    const onDecline = vi.fn();
    render(<QueueReadyCard secondsLeft={8} onAccept={onAccept} onDecline={onDecline} />);
    expect(screen.getByRole("alert")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Accept" }));
    fireEvent.click(screen.getByRole("button", { name: "Decline" }));
    expect(onAccept).toHaveBeenCalled();
    expect(onDecline).toHaveBeenCalled();
  });
});

describe("ClanRosterRow", () => {
  it("role chip and weekly XP", () => {
    render(<ClanRosterRow member="n0tail" role="officer" weeklyXp={12500} />);
    expect(screen.getByText("officer")).toBeInTheDocument();
    expect(screen.getByText(/12,500 XP this week/)).toBeInTheDocument();
  });
});
