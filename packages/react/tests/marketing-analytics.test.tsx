import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { CampaignSummaryCard, FunnelStepBar, UtmSourceRow, AbTestResultCard, AudienceChipList, EmailPerformanceStrip, AdSpendPacingMeter, ConversionGoalCard, HeatScaleLegend, CohortRetentionGrid, AttributionPathRow, ReportScheduleCard } from "../src";

describe("CampaignSummaryCard", () => {
  it("shows status and signed deltas", () => {
    render(<CampaignSummaryCard name="Spring" status="live" metrics={[{ label: "Leads", value: "10", delta: 14 }, { label: "CPL", value: "$9", delta: -5 }]} />);
    expect(screen.getByText("live")).toBeInTheDocument();
    expect(screen.getByText(/\+14%/)).toBeInTheDocument();
    expect(screen.getByText(/-5%/)).toBeInTheDocument();
  });
});

describe("FunnelStepBar", () => {
  it("computes conversion from the previous step", () => {
    render(<FunnelStepBar steps={[{ label: "A", value: 1000 }, { label: "B", value: 250 }, { label: "C", value: 125 }]} />);
    expect(screen.getByText(/^25%/)).toBeInTheDocument();
    expect(screen.getByText(/^50%/)).toBeInTheDocument();
    expect(screen.getByText("1,000")).toBeInTheDocument();
  });
});

describe("UtmSourceRow", () => {
  it("shows the conversion rate", () => {
    render(<UtmSourceRow source="google" medium="cpc" visits={200} conversions={5} maxVisits={400} />);
    expect(screen.getByText(/2\.5%/)).toBeInTheDocument();
    expect(screen.getByRole("listitem", { name: "google / cpc" })).toBeInTheDocument();
  });
});

describe("AbTestResultCard", () => {
  const c = { name: "Control", visitors: 1000, conversions: 50 };
  const v = { name: "B", visitors: 1000, conversions: 60 };
  it("calls a winner only above the threshold", () => {
    const { rerender } = render(<AbTestResultCard title="T" control={c} variant={v} confidence={90} />);
    expect(screen.getByText("Keep running")).toBeInTheDocument();
    expect(screen.getByText("+20.0%")).toBeInTheDocument();
    rerender(<AbTestResultCard title="T" control={c} variant={v} confidence={96} />);
    expect(screen.getByText("B wins")).toBeInTheDocument();
    rerender(<AbTestResultCard title="T" control={c} variant={{ ...v, conversions: 40 }} confidence={96} />);
    expect(screen.getByText("Control wins")).toBeInTheDocument();
  });
});

describe("AudienceChipList", () => {
  it("toggles segments and sums reach", () => {
    const onSelectedChange = vi.fn();
    const segs = [{ id: "a", name: "A", size: 1000 }, { id: "b", name: "B", size: 2000 }];
    render(<AudienceChipList segments={segs} selected={["a"]} onSelectedChange={onSelectedChange} />);
    expect(screen.getByRole("button", { name: /^A/ })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getAllByText("1K")).toHaveLength(2);
    fireEvent.click(screen.getByRole("button", { name: /^B/ }));
    expect(onSelectedChange).toHaveBeenCalledWith(["a", "b"]);
    fireEvent.click(screen.getByRole("button", { name: /^A/ }));
    expect(onSelectedChange).toHaveBeenLastCalledWith([]);
  });
});

describe("EmailPerformanceStrip", () => {
  it("uses delivered as the base for opens and clicks", () => {
    render(<EmailPerformanceStrip sent={1000} delivered={800} opened={400} clicked={80} unsubscribed={8} />);
    expect(screen.getByText("80.0%")).toBeInTheDocument();
    expect(screen.getByText("50.0%")).toBeInTheDocument();
    expect(screen.getByText("10.0%")).toBeInTheDocument();
    expect(screen.getByText("1.0%")).toBeInTheDocument();
  });
});

describe("AdSpendPacingMeter", () => {
  it("flags over, under and on pace", () => {
    const { rerender } = render(<AdSpendPacingMeter spent={8000} budget={10000} elapsed={0.5} />);
    expect(screen.getByRole("meter")).toHaveAttribute("aria-valuetext", expect.stringContaining("Overpacing"));
    rerender(<AdSpendPacingMeter spent={2000} budget={10000} elapsed={0.5} />);
    expect(screen.getByRole("meter")).toHaveAttribute("aria-valuetext", expect.stringContaining("Underspending"));
    rerender(<AdSpendPacingMeter spent={5200} budget={10000} elapsed={0.5} />);
    expect(screen.getByRole("meter")).toHaveAttribute("aria-valuetext", expect.stringContaining("On pace"));
    expect(screen.getByText("Expected $5,000 by now")).toBeInTheDocument();
  });
});

describe("ConversionGoalCard", () => {
  it("shows the daily rate needed and the reached state", () => {
    const { rerender } = render(<ConversionGoalCard title="G" current={640} goal={1000} daysLeft={12} />);
    expect(screen.getByText("64% complete, 30/day needed")).toBeInTheDocument();
    rerender(<ConversionGoalCard title="G" current={1000} goal={1000} daysLeft={12} />);
    expect(screen.getByText("Goal reached")).toBeInTheDocument();
  });
});

describe("HeatScaleLegend", () => {
  it("labels the ends", () => {
    render(<HeatScaleLegend min={0} max={100} unit="%" />);
    expect(screen.getByRole("img")).toHaveAttribute("aria-label", "Color scale: 0% lowest to 100% highest");
  });
});

describe("CohortRetentionGrid", () => {
  it("renders cells only for known periods and reports selection", () => {
    const onSelect = vi.fn();
    render(<CohortRetentionGrid cohorts={[{ label: "Jan", size: 100, retention: [100, 60, 40] }, { label: "Feb", size: 100, retention: [100, 70] }]} onSelect={onSelect} />);
    expect(screen.getAllByRole("button")).toHaveLength(5);
    fireEvent.click(screen.getByRole("button", { name: "Jan, M1: 60%" }));
    expect(onSelect).toHaveBeenCalledWith("Jan", 1, 60);
    expect(screen.getByRole("columnheader", { name: "M2" })).toBeInTheDocument();
  });
});

describe("AttributionPathRow", () => {
  it("names first and last touch for assistive tech", () => {
    render(<AttributionPathRow path={["Search", "Email", "Direct"]} conversions={42} revenue={12600} />);
    expect(screen.getByText("(first touch)")).toBeInTheDocument();
    expect(screen.getByText("(last touch)")).toBeInTheDocument();
    expect(screen.getByText("$12,600")).toBeInTheDocument();
  });
});

describe("ReportScheduleCard", () => {
  it("toggles and summarizes recipients", () => {
    const onEnabledChange = vi.fn();
    render(<ReportScheduleCard name="Weekly" cadence="Mondays" recipients={["a@x.com", "b@x.com", "c@x.com"]} enabled onEnabledChange={onEnabledChange} nextRun="Mon" />);
    expect(screen.getByText("To a@x.com, b@x.com and 1 more")).toBeInTheDocument();
    expect(screen.getByText("Next: Mon")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("switch", { name: "Weekly schedule" }));
    expect(onEnabledChange).toHaveBeenCalledWith(false);
  });
});
