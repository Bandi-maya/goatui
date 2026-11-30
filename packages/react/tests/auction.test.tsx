import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { AuctionClockTile } from "../src/components/auction-clock-tile";
import { BidIncrementPanel } from "../src/components/bid-increment-panel";
import { BidTraceRow } from "../src/components/bid-trace-row";
import { ProxyBidRow } from "../src/components/proxy-bid-row";
import { ReserveStatusChip } from "../src/components/reserve-status-chip";
import { LotSummaryCard } from "../src/components/lot-summary-card";
import { OutbidNotice } from "../src/components/outbid-notice";
import { LotPhotoStrip } from "../src/components/lot-photo-strip";
import { BuyerPremiumBreakdown } from "../src/components/buyer-premium-breakdown";
import { WonLotCard } from "../src/components/won-lot-card";
import { ConditionReportRow } from "../src/components/condition-report-row";
import { AbsenteeBidRow } from "../src/components/absentee-bid-row";

describe("auction family", () => {
  it("AuctionClockTile splits time, flags closing soon and closes", () => {
    vi.useFakeTimers();
    const closed = vi.fn();
    render(<AuctionClockTile secondsLeft={3} soonAt={10} onClosed={closed} />);
    expect(screen.getByRole("timer").getAttribute("aria-label")).toBe("0 days 0 hours 0 minutes 3 seconds left");
    expect(screen.getByText("Closing soon")).toBeTruthy();
    act(() => { vi.advanceTimersByTime(1000); });
    act(() => { vi.advanceTimersByTime(1000); });
    act(() => { vi.advanceTimersByTime(1000); });
    expect(screen.getByText("Closed")).toBeTruthy();
    expect(closed).toHaveBeenCalledTimes(1);
    vi.useRealTimers();
  });
  it("BidIncrementPanel needs a pick, then places current plus increment", () => {
    const place = vi.fn();
    render(<BidIncrementPanel current={1200} increments={[50, 100, 250]} leader="other" bidderCount={4} onPlaceBid={place} />);
    expect(screen.getByText("$1,200")).toBeTruthy();
    expect((screen.getByRole("button", { name: "Pick an increment" }) as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getByRole("radio", { name: "+$100" }));
    fireEvent.click(screen.getByRole("button", { name: "Place bid $1,300" }));
    expect(place).toHaveBeenCalledWith(1300);
  });
  it("BidTraceRow names the leader and you", () => {
    render(<ul><BidTraceRow bidder="Paddle 41" amount={1500} when="2 min ago" channel="phone" leading /><BidTraceRow bidder="Paddle 7" amount={1400} when="3 min ago" mine /></ul>);
    expect(screen.getByText("Leading")).toBeTruthy();
    expect(screen.getByText("You")).toBeTruthy();
    expect(screen.getByText("Phone, 2 min ago")).toBeTruthy();
  });
  it("ProxyBidRow validates against the minimum and saves", () => {
    const save = vi.fn();
    render(<ProxyBidRow minimum={1300} onSubmitMax={save} />);
    const input = screen.getByLabelText("Your maximum bid");
    fireEvent.change(input, { target: { value: "900" } });
    expect(screen.getByText("Enter $1,300 or more.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Save max" }));
    expect(save).not.toHaveBeenCalled();
    fireEvent.change(input, { target: { value: "2,000" } });
    fireEvent.click(screen.getByRole("button", { name: "Save max" }));
    expect(save).toHaveBeenCalledWith(2000);
    expect(screen.getByText(/Max set at \$2,000/)).toBeTruthy();
  });
  it("ReserveStatusChip words each state", () => {
    const { rerender } = render(<ReserveStatusChip state="not-met" gap={300} />);
    expect(screen.getByText("Reserve not met, $300 to go")).toBeTruthy();
    rerender(<ReserveStatusChip state="met" />);
    expect(screen.getByText("Reserve met")).toBeTruthy();
    rerender(<ReserveStatusChip state="none" />);
    expect(screen.getByText("No reserve")).toBeTruthy();
  });
  it("LotSummaryCard watch toggle moves the count", () => {
    const on = vi.fn();
    render(<LotSummaryCard lotNumber="14" title="Oak desk" currentBid={800} bids={1} watchers={11} closes="Closes Sat" onWatchChange={on} />);
    expect(screen.getByText("11 watching")).toBeTruthy();
    expect(screen.getByText("1 bid")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Watch" }));
    expect(screen.getByText("12 watching")).toBeTruthy();
    expect(on).toHaveBeenCalledWith(true);
  });
  it("OutbidNotice alerts, rebids and dismisses", () => {
    const again = vi.fn();
    render(<OutbidNotice lot="Lot 14" newBid={1500} yourBid={1400} nextMin={1550} onBidAgain={again} />);
    expect(screen.getByRole("alert")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Bid again $1,550" }));
    expect(again).toHaveBeenCalledWith(1550);
    fireEvent.click(screen.getByRole("button", { name: "Dismiss" }));
    expect(screen.queryByRole("alert")).toBeNull();
  });
  it("LotPhotoStrip steps with chevrons and thumbs", () => {
    render(<LotPhotoStrip photos={[{ id: "a", alt: "Front" }, { id: "b", alt: "Back" }, { id: "c", alt: "Mark" }]} />);
    expect(screen.getByText("Photo 1 of 3: Front")).toBeTruthy();
    expect((screen.getByRole("button", { name: "Previous photo" }) as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "Next photo" }));
    expect(screen.getByText("Photo 2 of 3: Back")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Show photo 3" }));
    expect(screen.getByText("Photo 3 of 3: Mark")).toBeTruthy();
  });
  it("BuyerPremiumBreakdown adds premium, fee and tax", () => {
    render(<BuyerPremiumBreakdown hammer={1000} premiumPercent={20} taxPercent={10} flatFee={10} />);
    expect(screen.getByText("$200.00")).toBeTruthy();
    expect(screen.getByText("$1,331.00")).toBeTruthy();
    expect(screen.getByText("That is $331.00 more than the hammer price.")).toBeTruthy();
  });
  it("WonLotCard shows totals and fires actions", () => {
    const pay = vi.fn();
    render(<WonLotCard lotNumber="14" title="Oak desk" hammer={1000} total={1230} payBy="Pay by Fri" onPay={pay} />);
    expect(screen.getByText("$1,230")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Pay now" }));
    expect(pay).toHaveBeenCalled();
  });
  it("ConditionReportRow grades and expands its note", () => {
    render(<ConditionReportRow area="Frame" grade="fair" note="Small chip, left foot." />);
    expect(screen.getByRole("img", { name: "Grade Fair, 2 of 4" })).toBeTruthy();
    expect(screen.queryByText("Small chip, left foot.")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Show note" }));
    expect(screen.getByText("Small chip, left foot.")).toBeTruthy();
  });
  it("AbsenteeBidRow offers edit only while just left", () => {
    const edit = vi.fn();
    const { rerender } = render(<ul><AbsenteeBidRow lot="14" title="Oak desk" amount={1600} status="placed" onEdit={edit} onCancel={() => {}} /></ul>);
    fireEvent.click(screen.getByRole("button", { name: "Edit bid" }));
    expect(edit).toHaveBeenCalled();
    rerender(<ul><AbsenteeBidRow lot="14" title="Oak desk" amount={1600} status="outbid" onEdit={edit} /></ul>);
    expect(screen.queryByRole("button", { name: "Edit bid" })).toBeNull();
    expect(screen.getByText("Outbid")).toBeTruthy();
  });
});
