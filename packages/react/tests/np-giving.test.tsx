import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { DonationAmountPicker } from "../src/components/donation-amount-picker";
import { RecurringGiftToggle } from "../src/components/recurring-gift-toggle";
import { CampaignThermometer } from "../src/components/campaign-thermometer";
import { DonorWallRow } from "../src/components/donor-wall-row";
import { MatchingGiftBanner } from "../src/components/matching-gift-banner";
import { DonationReceiptCard } from "../src/components/donation-receipt-card";

describe("DonationAmountPicker", () => {
  it("picks presets, moves with arrows and takes a custom amount", () => {
    const onValueChange = vi.fn();
    render(<DonationAmountPicker amounts={[10, 25, 50]} defaultValue={25} onValueChange={onValueChange} />);
    expect(screen.getByRole("radio", { name: "$25" })).toHaveAttribute("aria-checked", "true");
    fireEvent.keyDown(screen.getByRole("radio", { name: "$25" }), { key: "ArrowRight" });
    expect(onValueChange).toHaveBeenCalledWith(50);
    fireEvent.change(screen.getByLabelText("Other amount"), { target: { value: "37" } });
    expect(onValueChange).toHaveBeenLastCalledWith(37);
    expect(screen.getByLabelText("Other amount")).toHaveValue(37);
    fireEvent.change(screen.getByLabelText("Other amount"), { target: { value: "" } });
    expect(onValueChange).toHaveBeenLastCalledWith(null);
  });
});

describe("RecurringGiftToggle", () => {
  it("switches frequency and updates the hint", () => {
    const onValueChange = vi.fn();
    render(<RecurringGiftToggle onValueChange={onValueChange} />);
    expect(screen.getByText("A single gift today.")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("radio", { name: "Monthly" }));
    expect(onValueChange).toHaveBeenCalledWith("monthly");
    expect(screen.getByText(/every month/)).toBeInTheDocument();
    fireEvent.keyDown(screen.getByRole("radio", { name: "Monthly" }), { key: "ArrowRight" });
    expect(screen.getByRole("radio", { name: "Yearly" })).toHaveAttribute("aria-checked", "true");
  });
});

describe("CampaignThermometer", () => {
  it("shows percent and meter value", () => {
    render(<CampaignThermometer raised={7500} goal={10000} donors={120} timeLeft="12 days left" />);
    expect(screen.getByRole("meter", { name: "Campaign progress" })).toHaveAttribute("aria-valuetext", "75% of goal");
    expect(screen.getByText("$7,500")).toBeInTheDocument();
    expect(screen.getByText("120 donors")).toBeInTheDocument();
  });
  it("caps the meter value at the goal", () => {
    render(<CampaignThermometer raised={12000} goal={10000} />);
    expect(screen.getByRole("meter")).toHaveAttribute("aria-valuenow", "10000");
  });
});

describe("DonorWallRow", () => {
  it("hides the name when anonymous", () => {
    render(<DonorWallRow name="Asha Rao" amount={50} anonymous />);
    expect(screen.getByText("Anonymous")).toBeInTheDocument();
    expect(screen.queryByText("Asha Rao")).toBeNull();
  });
});

describe("MatchingGiftBanner", () => {
  it("words ratio and a used-up match", () => {
    const { rerender } = render(<MatchingGiftBanner matcher="Acme" ratio={2} remaining={5000} endsIn="Ends Friday" />);
    expect(screen.getByRole("status")).toHaveTextContent("Acme will match your gift 2 to 1");
    expect(screen.getByRole("status")).toHaveTextContent("$5,000 left · Ends Friday");
    rerender(<MatchingGiftBanner matcher="Acme" remaining={0} />);
    expect(screen.getByRole("status")).toHaveTextContent("fully used");
  });
});

describe("DonationReceiptCard", () => {
  it("lists the receipt and downloads", () => {
    const onDownload = vi.fn();
    render(<DonationReceiptCard donor="Asha" amount={100} deductible={90} date="2 Nov 2026" receiptNumber="R-1001" onDownload={onDownload} />);
    expect(screen.getByText("$90")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Download receipt" }));
    expect(onDownload).toHaveBeenCalled();
  });
});
