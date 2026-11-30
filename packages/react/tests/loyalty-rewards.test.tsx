import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { PointsBalanceTile, RewardCatalogCard, EarnHistoryRow, TierBenefitsList, ReferralCodeCard, StreakBonusChips, RedeemConfirmBody, ExpiringPointsRow, ChallengeProgressCard, LeaderboardRankRow, BadgeTile, BirthdayRewardBanner } from "../src";

describe("PointsBalanceTile", () => {
  it("formats points and shows tier progress, or top tier", () => {
    const { rerender } = render(<PointsBalanceTile points={12450} tier="Silver" nextTier="Gold" pointsToNext={550} tierProgressPoints={1450} />);
    expect(screen.getByText("12,450")).toBeInTheDocument();
    expect(screen.getByText("550")).toBeInTheDocument();
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "73");
    rerender(<PointsBalanceTile points={5} tier="Platinum" />);
    expect(screen.getByText("You are at the top tier")).toBeInTheDocument();
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "100");
  });
});

describe("RewardCatalogCard", () => {
  it("redeems when affordable, shows shortfall, and locked tier", () => {
    const f = vi.fn();
    const { rerender } = render(<RewardCatalogCard name="Free coffee" cost={500} balance={600} onRedeem={f} />);
    fireEvent.click(screen.getByRole("button", { name: "Redeem" }));
    expect(f).toHaveBeenCalled();
    rerender(<RewardCatalogCard name="Free coffee" cost={500} balance={320} onRedeem={f} />);
    expect(screen.getByRole("button", { name: "180 more points" })).toBeDisabled();
    rerender(<RewardCatalogCard name="Free coffee" cost={500} balance={900} locked requiredTier="Gold" onRedeem={f} />);
    expect(screen.getByRole("button", { name: "Gold members only" })).toBeDisabled();
  });
});

describe("EarnHistoryRow", () => {
  it("states earned, spent and pending in text", () => {
    const { rerender } = render(<EarnHistoryRow description="Order A-1" date="Dec 1" points={120} />);
    expect(screen.getByLabelText("Earned 120 points")).toHaveTextContent("+120");
    rerender(<EarnHistoryRow description="Redeemed coffee" date="Dec 2" points={-500} />);
    expect(screen.getByLabelText("Spent 500 points")).toHaveTextContent("-500");
    rerender(<EarnHistoryRow description="Order A-2" date="Dec 3" points={40} pending />);
    expect(screen.getByLabelText("Earned 40 points, pending")).toBeInTheDocument();
  });
});

describe("TierBenefitsList", () => {
  it("shows tier names only on locked benefits", () => {
    render(<TierBenefitsList tiers={["Bronze", "Silver", "Gold"]} currentTier="Silver" benefits={[{ id: "a", text: "Free shipping", tier: "Bronze" }, { id: "b", text: "Early access", tier: "Silver" }, { id: "c", text: "Birthday gift", tier: "Gold" }]} />);
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
    expect(screen.getByText("Gold")).toBeInTheDocument();
    expect(screen.queryByText("Bronze")).toBeNull();
  });
});

describe("ReferralCodeCard", () => {
  it("copies, shares, pluralizes and shows copied", () => {
    const c = vi.fn(); const s = vi.fn();
    const { rerender } = render(<ReferralCodeCard code="MAYA10" offer="Give $10, get $10" referredCount={1} onCopy={c} onShare={s} />);
    expect(screen.getByText((_, el) => el?.tagName === "SPAN" && el.textContent === "1 friend joined")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Copy code MAYA10" }));
    expect(c).toHaveBeenCalledWith("MAYA10");
    fireEvent.click(screen.getByRole("button", { name: "Share" }));
    expect(s).toHaveBeenCalledWith("MAYA10");
    rerender(<ReferralCodeCard code="MAYA10" offer="x" referredCount={3} copied onCopy={c} />);
    expect(screen.getByText("Copied")).toBeInTheDocument();
    expect(screen.getByText((_, el) => el?.tagName === "SPAN" && el.textContent === "3 friends joined")).toBeInTheDocument();
  });
});

describe("StreakBonusChips", () => {
  it("marks today and states done and bonus in text", () => {
    render(<StreakBonusChips streak={3} days={[{ id: "m", label: "M", done: true, bonus: 5 }, { id: "t", label: "T", done: false, bonus: 10, today: true }]} />);
    expect(screen.getByText(/Streak/)).toHaveTextContent("3 days");
    const items = screen.getAllByRole("listitem");
    expect(items[1]).toHaveAttribute("aria-current", "date");
    expect(items[0]).toHaveTextContent("done, bonus 5 points");
    expect(items[1]).toHaveTextContent("not done, bonus 10 points");
  });
});

describe("RedeemConfirmBody", () => {
  it("shows balance after and confirms or cancels", () => {
    const ok = vi.fn(); const no = vi.fn();
    render(<RedeemConfirmBody rewardName="Free coffee" cost={500} balance={1200} onConfirm={ok} onCancel={no} />);
    expect(screen.getByText("700")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Confirm" }));
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(ok).toHaveBeenCalled(); expect(no).toHaveBeenCalled();
  });
  it("blocks confirm when points are short", () => {
    render(<RedeemConfirmBody rewardName="Free coffee" cost={500} balance={200} onConfirm={() => {}} onCancel={() => {}} />);
    expect(screen.getByRole("button", { name: "Confirm" })).toBeDisabled();
    expect(screen.getByRole("alert")).toHaveTextContent("Not enough points");
  });
});

describe("ExpiringPointsRow", () => {
  it("shows days left, today wording and Use points", () => {
    const f = vi.fn();
    const { rerender } = render(<ExpiringPointsRow points={1200} expiresOn="Dec 31" daysLeft={5} onUse={f} />);
    expect(screen.getByText("5 days left")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Use points" }));
    expect(f).toHaveBeenCalled();
    rerender(<ExpiringPointsRow points={1200} expiresOn="Dec 31" daysLeft={1} />);
    expect(screen.getByText("1 day left")).toBeInTheDocument();
    rerender(<ExpiringPointsRow points={1200} expiresOn="Dec 31" daysLeft={0} />);
    expect(screen.getByText("Expires today")).toBeInTheDocument();
  });
});

describe("ChallengeProgressCard", () => {
  it("shows progress, then Claim when complete, then Claimed", () => {
    const f = vi.fn();
    const { rerender } = render(<ChallengeProgressCard name="Order 5 times" current={3} target={5} rewardPoints={200} timeLeft="5 days left" onClaim={f} />);
    expect(screen.getByText("3 of 5")).toBeInTheDocument();
    expect(screen.getByText("5 days left")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Claim" })).toBeNull();
    rerender(<ChallengeProgressCard name="Order 5 times" current={7} target={5} rewardPoints={200} onClaim={f} />);
    expect(screen.getByText("5 of 5")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Claim" }));
    expect(f).toHaveBeenCalled();
    rerender(<ChallengeProgressCard name="Order 5 times" current={5} target={5} rewardPoints={200} claimed />);
    expect(screen.getByText("Claimed")).toBeInTheDocument();
  });
});

describe("LeaderboardRankRow", () => {
  it("states rank change in text and marks the member", () => {
    const { rerender } = render(<LeaderboardRankRow rank={4} name="Ana" points={2300} change={2} isYou />);
    expect(screen.getByText("Up 2")).toBeInTheDocument();
    expect(screen.getByText("(you)")).toBeInTheDocument();
    expect(screen.getByText("2,300")).toBeInTheDocument();
    rerender(<LeaderboardRankRow rank={5} name="Raj" points={2000} change={-1} />);
    expect(screen.getByText("Down 1")).toBeInTheDocument();
    rerender(<LeaderboardRankRow rank={6} name="Lee" points={1900} />);
    expect(screen.getByText("No change")).toBeInTheDocument();
  });
});

describe("BadgeTile", () => {
  it("says earned or locked in its name and selects when interactive", () => {
    const f = vi.fn();
    const { rerender } = render(<BadgeTile name="Early bird" earned detail="Earned Nov 3" />);
    expect(screen.getByRole("group", { name: "Early bird, earned" })).toBeInTheDocument();
    rerender(<BadgeTile name="Streaker" earned={false} detail="3 of 5" onSelect={f} />);
    expect(screen.getByText("Locked, 3 of 5")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Streaker, locked" }));
    expect(f).toHaveBeenCalled();
  });
});

describe("BirthdayRewardBanner", () => {
  it("claims, dismisses and shows Claimed", () => {
    const c = vi.fn(); const d = vi.fn();
    const { rerender } = render(<BirthdayRewardBanner headline="Happy birthday, Maya" reward="500 bonus points" validUntil="Use by Dec 31" onClaim={c} onDismiss={d} />);
    fireEvent.click(screen.getByRole("button", { name: "Claim" }));
    fireEvent.click(screen.getByRole("button", { name: "Dismiss" }));
    expect(c).toHaveBeenCalled(); expect(d).toHaveBeenCalled();
    rerender(<BirthdayRewardBanner headline="Happy birthday, Maya" reward="x" claimed onClaim={c} />);
    expect(screen.getByRole("status")).toHaveTextContent("Claimed");
    expect(screen.queryByRole("button", { name: "Claim" })).toBeNull();
  });
});
