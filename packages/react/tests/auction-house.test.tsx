import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { LotCatalogueEntryRow, CurrentBidReserveStatusRow, AbsenteeBidCeilingRow, BidIncrementLadderRow, AuctionCountdownTimerTile, BuyerPremiumFeeBreakdownRow, ConditionReportNoteRow, ProvenanceRecordRow, PaddleNumberRegistrationRow, WinningLotInvoiceRow, ShippingCollectionArrangementRow, WatchedLotsAlertRow } from "../src";

describe("LotCatalogueEntryRow", () => {
  it("shows lot number, title and estimate", () => {
    render(<LotCatalogueEntryRow lotNumber="112" lot="Oak writing desk" estimate="$400 to $600" />);
    expect(screen.getByText("Lot 112")).toBeInTheDocument();
    expect(screen.getByText("Estimate $400 to $600")).toBeInTheDocument();
  });
});
describe("CurrentBidReserveStatusRow", () => {
  it("says each reserve state", () => {
    const { rerender } = render(<CurrentBidReserveStatusRow currentBid="$450" bids={7} reserve="met" />);
    expect(screen.getByText("Reserve met")).toBeInTheDocument();
    expect(screen.getByText("7 bids")).toBeInTheDocument();
    rerender(<CurrentBidReserveStatusRow currentBid="$450" bids={1} reserve="notMet" />);
    expect(screen.getByText("Reserve not met")).toBeInTheDocument();
    expect(screen.getByText("1 bid")).toBeInTheDocument();
    rerender(<CurrentBidReserveStatusRow currentBid="$450" bids={0} reserve="none" />);
    expect(screen.getByText("No reserve")).toBeInTheDocument();
  });
});
describe("AbsenteeBidCeilingRow", () => {
  it("writes each status", () => {
    const { rerender } = render(<AbsenteeBidCeilingRow lot="Desk" ceiling="$700" status="active" />);
    expect(screen.getByText("Active")).toBeInTheDocument();
    expect(screen.getByText("Ceiling $700")).toBeInTheDocument();
    rerender(<AbsenteeBidCeilingRow lot="Desk" ceiling="$700" status="outbid" />);
    expect(screen.getByText("Outbid")).toBeInTheDocument();
    rerender(<AbsenteeBidCeilingRow lot="Desk" ceiling="$700" status="won" />);
    expect(screen.getByText("Won")).toBeInTheDocument();
  });
});
describe("BidIncrementLadderRow", () => {
  it("marks the current step", () => {
    const { rerender } = render(<BidIncrementLadderRow range="$500 to $1,000" increment="$50" current />);
    expect(screen.getByText("Current step")).toBeInTheDocument();
    expect(screen.getByText("Steps of $50")).toBeInTheDocument();
    rerender(<BidIncrementLadderRow range="$1,000 to $2,000" increment="$100" />);
    expect(screen.queryByText("Current step")).toBeNull();
  });
});
describe("AuctionCountdownTimerTile", () => {
  it("shows time left, closing soon and closed", () => {
    const { rerender } = render(<AuctionCountdownTimerTile days={2} hours={4} minutes={30} />);
    expect(screen.getByRole("timer")).toHaveTextContent("2 d 4 h 30 min");
    rerender(<AuctionCountdownTimerTile hours={0} minutes={5} />);
    expect(screen.getByText("Closing soon")).toBeInTheDocument();
    rerender(<AuctionCountdownTimerTile hours={0} minutes={0} closed />);
    expect(screen.getByText("Bidding closed")).toBeInTheDocument();
  });
});
describe("BuyerPremiumFeeBreakdownRow", () => {
  it("shows each amount as given", () => {
    render(<BuyerPremiumFeeBreakdownRow hammer="$540.00" premium="$135.00 (25%)" fees="$12.00" total="$687.00" />);
    expect(screen.getByText("$540.00")).toBeInTheDocument();
    expect(screen.getByText("$135.00 (25%)")).toBeInTheDocument();
    expect(screen.getByText("$12.00")).toBeInTheDocument();
    expect(screen.getByText("$687.00")).toBeInTheDocument();
  });
});
describe("ConditionReportNoteRow", () => {
  it("writes the grade and note", () => {
    const { rerender } = render(<ConditionReportNoteRow lot="Desk" grade="good" note="Light wear to the top." />);
    expect(screen.getByText("Good condition")).toBeInTheDocument();
    expect(screen.getByText("Light wear to the top.")).toBeInTheDocument();
    rerender(<ConditionReportNoteRow lot="Desk" grade="excellent" note="x" />);
    expect(screen.getByText("Excellent condition")).toBeInTheDocument();
    rerender(<ConditionReportNoteRow lot="Desk" grade="fair" note="x" />);
    expect(screen.getByText("Fair condition")).toBeInTheDocument();
    rerender(<ConditionReportNoteRow lot="Desk" grade="poor" note="x" />);
    expect(screen.getByText("Poor condition")).toBeInTheDocument();
  });
});
describe("ProvenanceRecordRow", () => {
  it("says Documented or Undocumented", () => {
    const { rerender } = render(<ProvenanceRecordRow owner="Private collection, Lyon" years="1962 to 1998" documented />);
    expect(screen.getByText("Documented")).toBeInTheDocument();
    rerender(<ProvenanceRecordRow owner="x" years="y" documented={false} />);
    expect(screen.getByText("Undocumented")).toBeInTheDocument();
  });
});
describe("PaddleNumberRegistrationRow", () => {
  it("writes each status", () => {
    const { rerender } = render(<PaddleNumberRegistrationRow bidder="A. Rao" status="pending" />);
    expect(screen.getByText("Pending")).toBeInTheDocument();
    expect(screen.getByText("No paddle yet")).toBeInTheDocument();
    rerender(<PaddleNumberRegistrationRow bidder="A. Rao" paddle="204" status="approved" />);
    expect(screen.getByText("Approved")).toBeInTheDocument();
    expect(screen.getByText("Paddle 204")).toBeInTheDocument();
    rerender(<PaddleNumberRegistrationRow bidder="A. Rao" status="declined" />);
    expect(screen.getByText("Declined")).toBeInTheDocument();
  });
});
describe("WinningLotInvoiceRow", () => {
  it("pays or says Paid", () => {
    const f = vi.fn();
    const { rerender } = render(<WinningLotInvoiceRow lot="Desk" total="$687.00" dueOn="Mar 20" paid={false} onPay={f} />);
    expect(screen.getByText("$687.00 · due Mar 20")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Pay invoice for Desk" }));
    expect(f).toHaveBeenCalled();
    rerender(<WinningLotInvoiceRow lot="Desk" total="$687.00" paid />);
    expect(screen.getByText("Paid")).toBeInTheDocument();
  });
});
describe("ShippingCollectionArrangementRow", () => {
  it("says method and confirmation", () => {
    const { rerender } = render(<ShippingCollectionArrangementRow lot="Desk" method="collect" detail="Saturday 10 am to 4 pm" confirmed />);
    expect(screen.getByText("Collect · Saturday 10 am to 4 pm")).toBeInTheDocument();
    expect(screen.getByText("Confirmed")).toBeInTheDocument();
    rerender(<ShippingCollectionArrangementRow lot="Desk" method="ship" detail="Insured courier" confirmed={false} />);
    expect(screen.getByText("Ship · Insured courier")).toBeInTheDocument();
    expect(screen.getByText("Awaiting details")).toBeInTheDocument();
  });
});
describe("WatchedLotsAlertRow", () => {
  it("removes a watch", () => {
    const f = vi.fn();
    render(<WatchedLotsAlertRow lot="Desk" alert="Bidding opens in 1 hour" onRemove={f} />);
    fireEvent.click(screen.getByRole("button", { name: "Remove Desk from watched lots" }));
    expect(f).toHaveBeenCalled();
  });
});
