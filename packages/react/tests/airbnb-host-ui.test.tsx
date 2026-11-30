import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  OccupancyRateTile,
  GuestReviewReplyRow,
  HouseRulesAckRow,
  CalendarBlockRow,
  PayoutSummaryTile,
  ResponseRateChip,
  GuestIdVerificationRow,
  MinimumStayRuleRow,
  GuestWifiDetailsTile,
  CancellationPolicyRow,
  OccupancyTaxRemitRow,
  InstantBookToggleRow,
} from "../src";

describe("airbnb-style host property manager UI", () => {
  it("OccupancyRateTile derives the percent from the nights", () => {
    render(<OccupancyRateTile />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "68");
    expect(screen.getByText(/21 of 31 nights booked/i)).toBeInTheDocument();
    expect(screen.getByText("68%")).toBeInTheDocument();
  });

  it("GuestReviewReplyRow composes and posts a public reply", () => {
    const onReply = vi.fn();
    render(<GuestReviewReplyRow onReply={onReply} />);
    fireEvent.click(screen.getByRole("button", { name: /reply publicly/i }));
    fireEvent.change(screen.getByLabelText(/your reply/i), { target: { value: "Come back any time." } });
    fireEvent.click(screen.getByRole("button", { name: /post reply/i }));
    expect(onReply).toHaveBeenCalledWith("Come back any time.");
    expect(screen.getByText(/your reply: come back any time/i)).toBeInTheDocument();
  });

  it("HouseRulesAckRow ticks the agreement", () => {
    const onAcknowledge = vi.fn();
    render(<HouseRulesAckRow onAcknowledge={onAcknowledge} />);
    expect(screen.getByText(/the booking waits/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("checkbox", { name: /i have read and agree/i }));
    expect(onAcknowledge).toHaveBeenCalledWith(true);
    expect(screen.getByText(/the booking request can go through/i)).toBeInTheDocument();
  });

  it("CalendarBlockRow unblocks the dates", () => {
    const onUnblock = vi.fn();
    render(<CalendarBlockRow onUnblock={onUnblock} />);
    expect(screen.getByText("Blocked")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /unblock these dates/i }));
    expect(onUnblock).toHaveBeenCalled();
    expect(screen.getByText(/can be booked again/i)).toBeInTheDocument();
  });

  it("PayoutSummaryTile expands the fee breakdown", () => {
    render(<PayoutSummaryTile />);
    expect(screen.getByText("$1,240.00")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /view breakdown/i }));
    expect(screen.getByText("Host service fee")).toBeInTheDocument();
    expect(screen.getByText("-$72.00")).toBeInTheDocument();
  });

  it("ResponseRateChip opens its standing detail", () => {
    render(<ResponseRateChip />);
    fireEvent.click(screen.getByRole("button", { name: /98% response rate/i }));
    expect(screen.getByText(/above 90%/i)).toBeInTheDocument();
  });

  it("GuestIdVerificationRow marks the ID reviewed", () => {
    const onReview = vi.fn();
    render(<GuestIdVerificationRow onReview={onReview} />);
    expect(screen.getByText("Pending review")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /mark reviewed/i }));
    expect(onReview).toHaveBeenCalled();
    expect(screen.getByText("ID verified")).toBeInTheDocument();
  });

  it("MinimumStayRuleRow adjusts the minimum nights", () => {
    const onChange = vi.fn();
    render(<MinimumStayRuleRow onChange={onChange} />);
    expect(screen.getByText("2 nights")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /more nights/i }));
    expect(onChange).toHaveBeenCalledWith(3);
    expect(screen.getByText("3 nights")).toBeInTheDocument();
  });

  it("GuestWifiDetailsTile shows and copies the password", () => {
    render(<GuestWifiDetailsTile />);
    expect(screen.queryByText("harbour-light-22")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /^show$/i }));
    expect(screen.getByText("harbour-light-22")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /copy password/i }));
    expect(screen.getByText(/copied\. paste it/i)).toBeInTheDocument();
  });

  it("CancellationPolicyRow cycles to the next policy", () => {
    const onPolicyChange = vi.fn();
    render(<CancellationPolicyRow onPolicyChange={onPolicyChange} />);
    expect(screen.getByText("Moderate")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /change policy/i }));
    expect(onPolicyChange).toHaveBeenCalledWith("Firm");
    expect(screen.getByText(/50% refund up to 7 days/i)).toBeInTheDocument();
  });

  it("OccupancyTaxRemitRow marks the quarter remitted", () => {
    const onRemit = vi.fn();
    render(<OccupancyTaxRemitRow onRemit={onRemit} />);
    fireEvent.click(screen.getByRole("button", { name: /mark as remitted/i }));
    expect(onRemit).toHaveBeenCalled();
    expect(screen.getByText(/the receipt is saved/i)).toBeInTheDocument();
  });

  it("InstantBookToggleRow switches instant book off", () => {
    const onChange = vi.fn();
    render(<InstantBookToggleRow onChange={onChange} />);
    expect(screen.getByText(/book without asking first/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("switch", { name: /instant book/i }));
    expect(onChange).toHaveBeenCalledWith(false);
    expect(screen.getByText(/you review each request/i)).toBeInTheDocument();
  });
});
