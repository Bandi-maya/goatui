import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  SubscriberGrowthTile,
  DraftWordCountRow,
  SubjectLineTestRow,
  ArchiveIssueRow,
  ReferralRewardTile,
  DeliverabilityHealthChip,
  GuestPostCrossPromoRow,
  PaywallPreviewRow,
  SendTimeOptimizerRow,
  ListSegmentSizeRow,
  DoubleOptInStatusRow,
  IssueTemplatePickerRow,
} from "../src";

describe("creator newsletter and subscription publishing UI", () => {
  it("SubscriberGrowthTile opens the counting detail", () => {
    render(<SubscriberGrowthTile />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "84");
    fireEvent.click(screen.getByRole("button", { name: /how is this counted/i }));
    expect(screen.getByText(/confirmed subscribers only/i)).toBeInTheDocument();
  });

  it("DraftWordCountRow adds a section and flags over target", () => {
    const onChange = vi.fn();
    render(<DraftWordCountRow onChange={onChange} />);
    expect(screen.getByText(/1,240 of 1,500 words/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /add a 260-word section/i }));
    expect(onChange).toHaveBeenCalledWith(1500);
    fireEvent.click(screen.getByRole("button", { name: /add a 260-word section/i }));
    expect(screen.getByText("Over target")).toBeInTheDocument();
  });

  it("SubjectLineTestRow sends the winner", () => {
    const onPick = vi.fn();
    render(<SubjectLineTestRow onPick={onPick} />);
    fireEvent.click(screen.getByRole("button", { name: /send the winner/i }));
    expect(onPick).toHaveBeenCalledWith("Three links, one idea");
    expect(screen.getByText(/winner sent to everyone else/i)).toBeInTheDocument();
  });

  it("ArchiveIssueRow resends to new subscribers", () => {
    const onResend = vi.fn();
    render(<ArchiveIssueRow onResend={onResend} />);
    fireEvent.click(screen.getByRole("button", { name: /resend to new subscribers/i }));
    expect(onResend).toHaveBeenCalled();
    expect(screen.getByText(/joined after it went out/i)).toBeInTheDocument();
  });

  it("ReferralRewardTile copies the referral link", () => {
    const onCopy = vi.fn();
    render(<ReferralRewardTile onCopy={onCopy} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "60");
    fireEvent.click(screen.getByRole("button", { name: /copy referral link/i }));
    expect(onCopy).toHaveBeenCalled();
    expect(screen.getByText(/credits you automatically/i)).toBeInTheDocument();
  });

  it("DeliverabilityHealthChip opens the rates detail", () => {
    render(<DeliverabilityHealthChip />);
    fireEvent.click(screen.getByRole("button", { name: /deliverability healthy/i }));
    expect(screen.getByText(/bounces 0.4%/i)).toBeInTheDocument();
  });

  it("GuestPostCrossPromoRow confirms the swap", () => {
    const onConfirm = vi.fn();
    render(<GuestPostCrossPromoRow onConfirm={onConfirm} />);
    fireEvent.click(screen.getByRole("button", { name: /confirm the swap/i }));
    expect(onConfirm).toHaveBeenCalled();
    expect(screen.getByText(/lands in your draft folder/i)).toBeInTheDocument();
  });

  it("PaywallPreviewRow steps the free paragraphs", () => {
    const onChange = vi.fn();
    render(<PaywallPreviewRow onChange={onChange} />);
    expect(screen.getByText("2 paragraphs free")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /more paragraphs/i }));
    expect(onChange).toHaveBeenCalledWith(3);
    expect(screen.getByText("3 paragraphs free")).toBeInTheDocument();
  });

  it("SendTimeOptimizerRow moves the send time", () => {
    const onApply = vi.fn();
    render(<SendTimeOptimizerRow onApply={onApply} />);
    fireEvent.click(screen.getByRole("button", { name: /move to tuesdays 7 am/i }));
    expect(onApply).toHaveBeenCalled();
    expect(screen.getByText(/next four issues/i)).toBeInTheDocument();
  });

  it("ListSegmentSizeRow queues a segment send", () => {
    const onSend = vi.fn();
    render(<ListSegmentSizeRow onSend={onSend} />);
    fireEvent.click(screen.getByRole("button", { name: /send to this segment/i }));
    expect(onSend).toHaveBeenCalled();
    expect(screen.getByText(/sits this one out/i)).toBeInTheDocument();
  });

  it("DoubleOptInStatusRow resends confirmations once", () => {
    const onResend = vi.fn();
    render(<DoubleOptInStatusRow onResend={onResend} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "88");
    fireEvent.click(screen.getByRole("button", { name: /resend confirmations/i }));
    expect(onResend).toHaveBeenCalled();
    expect(screen.getByText(/let them go/i)).toBeInTheDocument();
  });

  it("IssueTemplatePickerRow picks a layout", () => {
    const onChange = vi.fn();
    render(<IssueTemplatePickerRow onChange={onChange} />);
    fireEvent.click(screen.getByRole("button", { name: /links/i }));
    expect(onChange).toHaveBeenCalledWith("Links");
    expect(screen.getByText(/fastest to write/i)).toBeInTheDocument();
  });
});
