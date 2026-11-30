import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { PolicySummaryCard } from "../src/components/policy-summary-card";
import { CoverageComparisonColumn } from "../src/components/coverage-comparison-column";
import { ClaimStatusStepper } from "../src/components/claim-status-stepper";
import { DeductibleSlider } from "../src/components/deductible-slider";
import { PremiumBreakdownBar } from "../src/components/premium-breakdown-bar";
import { QuoteResultTile } from "../src/components/quote-result-tile";

describe("PolicySummaryCard", () => {
  it("masks the number and shows status", () => {
    render(<PolicySummaryCard type="Home" number="HP-99887766" holder="Asha" coverage={500000} premium={95} status="pending" />);
    expect(screen.getByText(/ending 7766/)).toBeInTheDocument();
    expect(screen.queryByText(/HP-99887766/)).toBeNull();
    expect(screen.getByText("$500,000")).toBeInTheDocument();
    expect(screen.getByText("pending")).toBeInTheDocument();
  });
});

describe("CoverageComparisonColumn", () => {
  it("words inclusion and selects", () => {
    const onSelect = vi.fn();
    render(<CoverageComparisonColumn plan="Plus" price={40} recommended coverages={[{ label: "Theft", included: true }, { label: "Flood", included: false }, { label: "Contents", included: "Up to $50k" }]} onSelect={onSelect} />);
    expect(screen.getByText("Included")).toBeInTheDocument();
    expect(screen.getByText("Not included")).toBeInTheDocument();
    expect(screen.getByText("Up to $50k")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Choose Plus" }));
    expect(onSelect).toHaveBeenCalled();
  });
});

describe("ClaimStatusStepper", () => {
  it("marks done, current and upcoming", () => {
    render(<ClaimStatusStepper steps={["Filed", "Review", "Paid"]} current={1} claimId="C-1" />);
    expect(screen.getByText("Review").closest("li")).toHaveAttribute("aria-current", "step");
    expect(screen.getByText("done")).toBeInTheDocument();
    expect(screen.getByText("upcoming")).toBeInTheDocument();
  });
});

describe("DeductibleSlider", () => {
  const options = [{ deductible: 250, premium: 120 }, { deductible: 500, premium: 100 }, { deductible: 1000, premium: 80 }];
  it("steps through options", () => {
    const onValueChange = vi.fn();
    render(<DeductibleSlider options={options} onValueChange={onValueChange} />);
    const r = screen.getByLabelText("Deductible");
    fireEvent.change(r, { target: { value: "2" } });
    expect(onValueChange).toHaveBeenCalledWith(2, options[2]);
    expect(screen.getByText("$80 / mo")).toBeInTheDocument();
    expect(r).toHaveAttribute("aria-valuetext", "$1,000 deductible, $80 per mo");
  });
});

describe("PremiumBreakdownBar", () => {
  it("totals the parts", () => {
    render(<PremiumBreakdownBar parts={[{ label: "Base", amount: 70 }, { label: "Tax", amount: 12 }]} />);
    expect(screen.getByText("$82 / mo")).toBeInTheDocument();
    expect(screen.getByRole("img")).toHaveAccessibleName("Base $70, Tax $12");
  });
});

describe("QuoteResultTile", () => {
  it("toggles selection", () => {
    const onSelectedChange = vi.fn();
    render(<QuoteResultTile insurer="Acme" premium={88} onSelectedChange={onSelectedChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Select Acme quote" }));
    expect(onSelectedChange).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Selected Acme quote" })).toHaveAttribute("aria-pressed", "true");
  });
});
