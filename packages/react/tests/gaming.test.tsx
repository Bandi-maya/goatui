import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { PlayerCard, MatchScoreboard, AchievementGrid, InventoryGrid, GuildMemberList, QuestLog, XpProgressBar, SeasonPassTrack, LobbyList, CooldownButton, PartyStatusBar, MatchFeed } from "../src";
import { SeasonPassTrackWorker } from "../src/components/season-pass-track-worker";

describe("gaming family", () => {
  it("PlayerCard shows level and adds friend", () => {
    const fn = vi.fn();
    render(<PlayerCard name="Kai Ito" level={42} rank="Gold II" status="in-game" onAddFriend={fn} />);
    expect(screen.getByText("42")).toBeTruthy();
    fireEvent.click(screen.getByText("Add friend"));
    expect(fn).toHaveBeenCalled();
  });
  it("MatchScoreboard names the leader", () => {
    render(<MatchScoreboard teams={[{ id: "a", name: "Red", score: 10 }, { id: "b", name: "Blue", score: 7 }]} players={[{ id: "1", name: "Kai", team: "a", kills: 5, deaths: 2, assists: 1, isYou: true }]} />);
    expect(screen.getByText(/Red · Leading/)).toBeTruthy();
    expect(screen.getByText("(you)")).toBeTruthy();
  });
  it("AchievementGrid reveals description", () => {
    render(<AchievementGrid achievements={[{ id: "a", title: "First win", description: "Win a match", unlocked: false, progress: 0.5 }]} />);
    fireEvent.click(screen.getByRole("button", { name: /First win/ }));
    expect(screen.getByRole("status").textContent).toContain("50% done");
  });
  it("InventoryGrid selects an item", () => {
    const fn = vi.fn();
    render(<InventoryGrid slots={6} onItemSelect={fn} items={[{ id: "s", name: "Sword", rarity: "epic" }, { id: "p", name: "Potion", qty: 3 }]} />);
    fireEvent.click(screen.getByRole("option", { name: /Sword/ }));
    expect(fn).toHaveBeenCalledWith("s");
  });
  it("GuildMemberList filters online", () => {
    render(<GuildMemberList members={[{ id: "1", name: "Ana Ruiz", role: "leader", online: true, contribution: 10 }, { id: "2", name: "Bo Lee", role: "member", online: false, contribution: 5 }]} />);
    fireEvent.click(screen.getByText("Online only"));
    expect(screen.queryByText("Bo Lee")).toBeNull();
  });
  it("QuestLog pins a quest", () => {
    const fn = vi.fn();
    render(<QuestLog onPinChange={fn} quests={[{ id: "a", title: "Hunt", objectives: [{ id: "o", text: "Kill 5", have: 2, need: 5 }] }, { id: "b", title: "Gather", objectives: [{ id: "p", text: "Collect 3", have: 3, need: 3 }] }]} />);
    fireEvent.click(screen.getAllByText("Pin")[1]);
    expect(fn).toHaveBeenCalledWith("b");
  });
  it("XpProgressBar computes level", () => {
    render(<XpProgressBar xp={150} perLevel={100} />);
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("25");
  });
  it("LobbyList disables full rooms", () => {
    render(<LobbyList lobbies={[{ id: "a", name: "Alpha", mode: "Duo", players: 2, capacity: 2 }, { id: "b", name: "Beta", mode: "Squad", players: 1, capacity: 4 }]} />);
    expect((screen.getByRole("button", { name: "Join Alpha" }) as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getByText("Hide full"));
    expect(screen.queryByText("Alpha")).toBeNull();
  });
  it("CooldownButton locks after a press", () => {
    vi.useFakeTimers();
    const fn = vi.fn();
    render(<CooldownButton cooldown={2} onClick={fn}>Dash</CooldownButton>);
    fireEvent.click(screen.getByText("Dash"));
    expect(fn).toHaveBeenCalledTimes(1);
    expect((screen.getByRole("button") as HTMLButtonElement).disabled).toBe(true);
    for (let i = 0; i < 2; i++) act(() => { vi.advanceTimersByTime(1000); });
    expect((screen.getByRole("button") as HTMLButtonElement).disabled).toBe(false);
    vi.useRealTimers();
  });
  it("PartyStatusBar marks down and low", () => {
    render(<PartyStatusBar members={[{ id: "a", name: "Tank", hp: 0, maxHp: 100 }, { id: "b", name: "Healer", hp: 20, maxHp: 100 }]} />);
    expect(screen.getByText("Down")).toBeTruthy();
    expect(screen.getByText("Low 20")).toBeTruthy();
  });
  it("MatchFeed shows newest first and limits", () => {
    render(<MatchFeed limit={2} events={[{ id: "1", time: "0:10", actor: "A", action: "took" }, { id: "2", time: "0:20", actor: "B", action: "took" }, { id: "3", time: "0:30", actor: "C", action: "took" }]} />);
    const items = screen.getAllByRole("listitem");
    expect(items.length).toBe(2);
    expect(items[0].textContent).toContain("C");
  });
});

describe("restored tests (recovered from worker patches)", () => {
  const SeasonPassTrack = SeasonPassTrackWorker;
  it("SeasonPassTrack claims a reached tier", () => {
    const fn = vi.fn();
    render(<SeasonPassTrack level={2} onClaim={fn} tiers={[{ level: 1, free: "Coins" }, { level: 3, free: "Skin" }]} />);
    fireEvent.click(screen.getByRole("button", { name: /Free tier 1/ }));
    expect(fn).toHaveBeenCalledWith(1, "free");
    expect((screen.getByRole("button", { name: /Free tier 3/ }) as HTMLButtonElement).disabled).toBe(true);
  });
});
