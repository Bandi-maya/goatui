import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { DonationGoalProgressTile, RecentDonorRow, RecurringGiftStatusRow, MatchingGiftDeadlineChip, CampaignUpdatePostRow, DonorTierBadgeRow, EventTicketSalesTile, PledgeReminderRow, InKindDonationRow, TaxReceiptSentRow, PeerFundraiserLeaderboardRow, ThankYouCallTaskRow } from "../src";

describe("DonationGoalProgressTile", () => {
  it("shows raised, goal and reached", () => {
    const { rerender } = render(<DonationGoalProgressTile raised={12400} goal={20000} />);
    expect(screen.getByText("$12,400")).toBeInTheDocument();
    expect(screen.getByText("of $20,000 goal")).toBeInTheDocument();
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "12400");
    rerender(<DonationGoalProgressTile raised={21000} goal={20000} />);
    expect(screen.getByText("Goal reached")).toBeInTheDocument();
    rerender(<DonationGoalProgressTile raised={5} goal={10} format={(n) => `${n} EUR`} />);
    expect(screen.getByText("5 EUR")).toBeInTheDocument();
  });
});
describe("RecentDonorRow", () => {
  it("hides the name when anonymous", () => {
    const { rerender } = render(<RecentDonorRow donor="Ana Ruiz" amount="$50.00" when="2 hours ago" />);
    expect(screen.getByText("Ana Ruiz")).toBeInTheDocument();
    expect(screen.getByText("$50.00")).toBeInTheDocument();
    rerender(<RecentDonorRow donor="Ana Ruiz" amount="$50.00" anonymous />);
    expect(screen.getByText("Anonymous donor")).toBeInTheDocument();
    expect(screen.queryByText("Ana Ruiz")).toBeNull();
  });
});
describe("RecurringGiftStatusRow", () => {
  it("writes each status", () => {
    const { rerender } = render(<RecurringGiftStatusRow donor="Ben" amount="$25.00" cadence="monthly" status="active" />);
    expect(screen.getByText("Active")).toBeInTheDocument();
    expect(screen.getByText("$25.00 every month")).toBeInTheDocument();
    rerender(<RecurringGiftStatusRow donor="Ben" amount="$25.00" cadence="yearly" status="paused" />);
    expect(screen.getByText("Paused")).toBeInTheDocument();
    expect(screen.getByText("$25.00 every year")).toBeInTheDocument();
    rerender(<RecurringGiftStatusRow donor="Ben" amount="$25.00" cadence="monthly" status="failed" />);
    expect(screen.getByText("Payment failed")).toBeInTheDocument();
  });
});
describe("MatchingGiftDeadlineChip", () => {
  it("writes the deadline", () => {
    const { rerender } = render(<MatchingGiftDeadlineChip daysLeft={5} />);
    expect(screen.getByText("Matching ends in 5 days")).toBeInTheDocument();
    rerender(<MatchingGiftDeadlineChip daysLeft={1} />);
    expect(screen.getByText("Matching ends in 1 day")).toBeInTheDocument();
    rerender(<MatchingGiftDeadlineChip daysLeft={0} />);
    expect(screen.getByText("Matching ends today")).toBeInTheDocument();
    rerender(<MatchingGiftDeadlineChip daysLeft={-1} />);
    expect(screen.getByText("Matching ended")).toBeInTheDocument();
  });
});
describe("CampaignUpdatePostRow", () => {
  it("shows title, excerpt and byline", () => {
    render(<CampaignUpdatePostRow title="We hit 60 percent" excerpt="Thank you all." author="Priya" date="Mar 3" />);
    expect(screen.getByText("We hit 60 percent")).toBeInTheDocument();
    expect(screen.getByText("Thank you all.")).toBeInTheDocument();
    expect(screen.getByText("Priya \u00b7 Mar 3")).toBeInTheDocument();
  });
});
describe("DonorTierBadgeRow", () => {
  it("writes the tier name", () => {
    render(<DonorTierBadgeRow donor="Cy" tier="Champion" total="$1,200 given" />);
    expect(screen.getByText("Champion")).toBeInTheDocument();
    expect(screen.getByText("$1,200 given")).toBeInTheDocument();
  });
});
describe("EventTicketSalesTile", () => {
  it("shows left and sold out", () => {
    const { rerender } = render(<EventTicketSalesTile sold={142} capacity={200} />);
    expect(screen.getByText("142 of 200 sold")).toBeInTheDocument();
    expect(screen.getByText("58 left")).toBeInTheDocument();
    rerender(<EventTicketSalesTile sold={200} capacity={200} />);
    expect(screen.getByText("Sold out")).toBeInTheDocument();
  });
});
describe("PledgeReminderRow", () => {
  it("writes due state and reminds", () => {
    const f = vi.fn();
    const { rerender } = render(<PledgeReminderRow donor="Di" amount="$500.00" daysLeft={10} onRemind={f} />);
    expect(screen.getByText("$500.00 \u00b7 Due in 10 days")).toBeInTheDocument();
    expect(screen.getByText("Pledged")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Remind Di" }));
    expect(f).toHaveBeenCalled();
    rerender(<PledgeReminderRow donor="Di" amount="$500.00" daysLeft={2} />);
    expect(screen.getByText("Due soon")).toBeInTheDocument();
    rerender(<PledgeReminderRow donor="Di" amount="$500.00" daysLeft={0} />);
    expect(screen.getByText("$500.00 \u00b7 Due today")).toBeInTheDocument();
    rerender(<PledgeReminderRow donor="Di" amount="$500.00" daysLeft={-1} />);
    expect(screen.getByText("$500.00 \u00b7 Overdue 1 day")).toBeInTheDocument();
    expect(screen.getByText("Overdue")).toBeInTheDocument();
  });
});
describe("InKindDonationRow", () => {
  it("writes Received or Promised", () => {
    const { rerender } = render(<InKindDonationRow donor="Oak Hall" item="40 folding chairs" value="$800" received={false} />);
    expect(screen.getByText("Promised")).toBeInTheDocument();
    expect(screen.getByText("Oak Hall \u00b7 $800")).toBeInTheDocument();
    rerender(<InKindDonationRow donor="Oak Hall" item="40 folding chairs" received />);
    expect(screen.getByText("Received")).toBeInTheDocument();
  });
});
describe("TaxReceiptSentRow", () => {
  it("sends when not sent", () => {
    const f = vi.fn();
    const { rerender } = render(<TaxReceiptSentRow donor="Eli" sent={false} onSend={f} />);
    expect(screen.getAllByText("Not sent")).toHaveLength(2);
    fireEvent.click(screen.getByRole("button", { name: "Send receipt to Eli" }));
    expect(f).toHaveBeenCalled();
    rerender(<TaxReceiptSentRow donor="Eli" sent sentOn="Mar 3" onSend={f} />);
    expect(screen.getByText("Sent Mar 3")).toBeInTheDocument();
    expect(screen.queryByRole("button")).toBeNull();
  });
});
describe("PeerFundraiserLeaderboardRow", () => {
  it("shows rank, raised and donors", () => {
    const { rerender } = render(<PeerFundraiserLeaderboardRow rank={1} name="Team Fay" raised="$3,210" donors={41} />);
    expect(screen.getByText("Rank")).toBeInTheDocument();
    expect(screen.getByText("41 donors")).toBeInTheDocument();
    expect(screen.getByText("$3,210")).toBeInTheDocument();
    rerender(<PeerFundraiserLeaderboardRow rank={2} name="Team Fay" raised="$10" donors={1} />);
    expect(screen.getByText("1 donor")).toBeInTheDocument();
  });
});
describe("ThankYouCallTaskRow", () => {
  it("marks the call done", () => {
    const f = vi.fn();
    const { rerender } = render(<ThankYouCallTaskRow donor="Gus" phone="(555) 010-0177" done={false} onDone={f} />);
    expect(screen.getByText("To call")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Mark call to Gus done" }));
    expect(f).toHaveBeenCalled();
    rerender(<ThankYouCallTaskRow donor="Gus" done onDone={f} />);
    expect(screen.getByText("Called")).toBeInTheDocument();
    expect(screen.queryByRole("button")).toBeNull();
  });
});
