import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { InventorySlot } from "../src/components/inventory-slot";
import { QuestProgressRow } from "../src/components/quest-progress-row";
import { ClanRosterRow } from "../src/components/clan-roster-row";
import { CurrencyBalancePill } from "../src/components/currency-balance-pill";
import { SeasonPassTrack } from "../src/components/season-pass-track";
import { LoadoutPickerTile } from "../src/components/loadout-picker-tile";

describe("InventorySlot", () => {
  it("puts the rarity in the name and toggles", () => {
    const onSelectedChange = vi.fn();
    render(<InventorySlot name="Frost Blade" rarity="legendary" quantity={3} onSelectedChange={onSelectedChange} />);
    const b = screen.getByRole("button", { name: "Frost Blade, legendary, quantity 3" });
    fireEvent.click(b);
    expect(onSelectedChange).toHaveBeenCalledWith(true);
    expect(b).toHaveAttribute("aria-pressed", "true");
  });
  it("disables an empty slot", () => {
    render(<InventorySlot />);
    expect(screen.getByRole("button", { name: "Empty slot" })).toBeDisabled();
  });
});

describe("QuestProgressRow", () => {
  it("shows claim only when complete, then Claimed", () => {
    const onClaimedChange = vi.fn();
    const { rerender } = render(<QuestProgressRow title="Win 5 matches" progress={3} target={5} reward="100 gems" />);
    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.getByRole("meter", { name: "Win 5 matches progress" })).toHaveAttribute("aria-valuenow", "3");
    rerender(<QuestProgressRow title="Win 5 matches" progress={7} target={5} onClaimedChange={onClaimedChange} />);
    expect(screen.getByText("5/5")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Claim" }));
    expect(onClaimedChange).toHaveBeenCalledWith(true);
    expect(screen.getByText("Claimed")).toBeInTheDocument();
  });
});

describe("ClanRosterRow", () => {
  it("words the presence", () => {
    const { rerender } = render(<ClanRosterRow name="Ash" role="leader" status="in-game" />);
    expect(screen.getByText("In game")).toBeInTheDocument();
    rerender(<ClanRosterRow name="Ash" status="offline" lastSeen="2 h ago" />);
    expect(screen.getByText("Offline · 2 h ago")).toBeInTheDocument();
  });
});

describe("CurrencyBalancePill", () => {
  it("reads the full number and shortens the display", () => {
    const onAdd = vi.fn();
    render(<CurrencyBalancePill amount={12500} currency="Gems" onAdd={onAdd} />);
    expect(screen.getByLabelText("12,500 Gems")).toBeInTheDocument();
    expect(screen.getByText("13k")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Get more Gems" }));
    expect(onAdd).toHaveBeenCalled();
  });
});

describe("SeasonPassTrack", () => {
  const tiers = [{ level: 1, reward: "Banner" }, { level: 2, reward: "Skin", premium: true }, { level: 3, reward: "Emote" }];
  it("states each tier and claims a ready one", () => {
    const onClaimedChange = vi.fn();
    render(<SeasonPassTrack tiers={tiers} currentLevel={2} onClaimedChange={onClaimedChange} />);
    expect(screen.getByText("Premium only")).toBeInTheDocument();
    expect(screen.getByText("Locked")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Claim level 1/ }));
    expect(onClaimedChange).toHaveBeenCalledWith([1]);
    expect(screen.getByText("Claimed")).toBeInTheDocument();
  });
  it("lets premium owners claim premium tiers", () => {
    render(<SeasonPassTrack tiers={tiers} currentLevel={2} hasPremium />);
    expect(screen.getByRole("button", { name: /Claim level 2/ })).toBeInTheDocument();
  });
});

describe("LoadoutPickerTile", () => {
  it("equips and unequips", () => {
    const onSelectedChange = vi.fn();
    render(<LoadoutPickerTile name="Assault" items={["Rifle", "Smoke"]} onSelectedChange={onSelectedChange} />);
    const b = screen.getByRole("button", { name: "Assault loadout" });
    fireEvent.click(b);
    expect(onSelectedChange).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Assault loadout, equipped" })).toHaveAttribute("aria-pressed", "true");
  });
});
