import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { VehicleFinanceSummary } from "../src/components/vehicle-finance-summary";
import { VehicleHistoryReportRow } from "../src/components/vehicle-history-report-row";
import { VehicleFeatureGrid } from "../src/components/vehicle-feature-grid";
import { DealerContactCard } from "../src/components/dealer-contact-card";
import { VehicleCompareRow } from "../src/components/vehicle-compare-row";
import { InspectionScoreTile } from "../src/components/inspection-score-tile";

describe("VehicleFinanceSummary", () => {
  it("computes a standard loan payment", () => {
    render(<VehicleFinanceSummary price={20000} down={5000} apr={6} termMonths={60} />);
    expect(screen.getByText("$290")).toBeInTheDocument();
    expect(screen.getByText("$15,000")).toBeInTheDocument();
    expect(screen.getByText("60 months at 6%")).toBeInTheDocument();
    expect(screen.getByText("$2,400")).toBeInTheDocument();
  });
  it("handles zero apr and a down payment above the price", () => {
    const { rerender } = render(<VehicleFinanceSummary price={12000} down={0} apr={0} termMonths={12} />);
    expect(screen.getByText("$1,000")).toBeInTheDocument();
    rerender(<VehicleFinanceSummary price={5000} down={6000} apr={5} termMonths={12} />);
    expect(screen.getAllByText("$0").length).toBeGreaterThan(0);
  });
});

describe("VehicleHistoryReportRow", () => {
  it("says the result in words", () => {
    render(<VehicleHistoryReportRow label="Accidents" result="review" detail="1 minor" />);
    expect(screen.getByText("Review")).toBeInTheDocument();
  });
});

describe("VehicleFeatureGrid", () => {
  it("selects features and counts them", () => {
    const onValueChange = vi.fn();
    render(<VehicleFeatureGrid features={[{ id: "a", label: "Sunroof" }, { id: "b", label: "Heated seats" }]} onValueChange={onValueChange} />);
    fireEvent.click(screen.getByRole("checkbox", { name: "Sunroof" }));
    fireEvent.click(screen.getByRole("checkbox", { name: "Heated seats" }));
    expect(onValueChange).toHaveBeenLastCalledWith(["a", "b"]);
    expect(screen.getByRole("status")).toHaveTextContent("2 selected");
    fireEvent.click(screen.getByRole("checkbox", { name: "Sunroof" }));
    expect(onValueChange).toHaveBeenLastCalledWith(["b"]);
  });
});

describe("DealerContactCard", () => {
  it("builds a tel link and messages", () => {
    const onMessage = vi.fn();
    render(<DealerContactCard name="Metro Motors" rating={4.6} phone="+1 (555) 010-3300" onMessage={onMessage} />);
    expect(screen.getByRole("link", { name: "Call" })).toHaveAttribute("href", "tel:+15550103300");
    expect(screen.getByLabelText("Rated 4.6 out of 5")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Message" }));
    expect(onMessage).toHaveBeenCalled();
  });
});

describe("VehicleCompareRow", () => {
  it("marks the best value and labels each for screen readers", () => {
    render(<VehicleCompareRow label="Mileage" values={["42,000", "30,000"]} best={1} vehicles={["Civic", "Golf"]} />);
    expect(screen.getByRole("group", { name: "Mileage" })).toBeInTheDocument();
    expect(screen.getByText("(best)")).toBeInTheDocument();
    expect(screen.getByText("Golf:")).toBeInTheDocument();
  });
});

describe("InspectionScoreTile", () => {
  it("scores from passed checks", () => {
    render(<InspectionScoreTile categories={[{ label: "Engine", passed: 18, total: 20 }, { label: "Body", passed: 9, total: 10 }]} />);
    expect(screen.getByRole("status")).toHaveAccessibleName("Inspection score 90 percent, Good, 27 of 30 checks passed");
    expect(screen.getByRole("meter", { name: "Engine" })).toHaveAttribute("aria-valuenow", "18");
  });
});
