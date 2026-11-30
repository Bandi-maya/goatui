import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { RepairQuoteByPartRow, RepairStageTrackerRow, PartsOnOrderEtaRow, TradeInValueEstimateRow, RepairReadyByChip, WaterDamageIndicatorRow, TechnicianBenchAssignmentRow, PartGradeChoiceRow, RepairPriceApprovalRow, UpdateContactPreferenceRow, PostRepairFunctionTestRow, DeviceRepairHistoryRow } from "../src";

describe("RepairQuoteByPartRow", () => {
  it("shows part, labour and total as given", () => {
    render(<RepairQuoteByPartRow part="Screen" partPrice="$89.00" labour="$30.00" total="$119.00" />);
    expect(screen.getByText("Part $89.00 · labour $30.00")).toBeInTheDocument();
    expect(screen.getByText("$119.00")).toBeInTheDocument();
  });
});
describe("RepairStageTrackerRow", () => {
  it("says the step and the complete state", () => {
    const stages = ["Checked in", "Diagnosing", "Repairing", "Testing"];
    const { rerender } = render(<RepairStageTrackerRow stages={stages} current={2} />);
    expect(screen.getByText("Step 3 of 4")).toBeInTheDocument();
    expect(screen.getByText("Repairing")).toBeInTheDocument();
    expect(screen.getByText("Repairing, current")).toBeInTheDocument();
    rerender(<RepairStageTrackerRow stages={stages} current={4} />);
    expect(screen.getByText("Repair complete")).toBeInTheDocument();
  });
});
describe("PartsOnOrderEtaRow", () => {
  it("writes each status", () => {
    const { rerender } = render(<PartsOnOrderEtaRow part="Battery" eta="Thu, Mar 6" status="ordered" />);
    expect(screen.getByText("Ordered")).toBeInTheDocument();
    expect(screen.getByText("Expected Thu, Mar 6")).toBeInTheDocument();
    rerender(<PartsOnOrderEtaRow part="Battery" status="shipped" />);
    expect(screen.getByText("Shipped")).toBeInTheDocument();
    rerender(<PartsOnOrderEtaRow part="Battery" eta="x" status="arrived" />);
    expect(screen.getByText("Arrived")).toBeInTheDocument();
    expect(screen.queryByText(/Expected/)).toBeNull();
  });
});
describe("TradeInValueEstimateRow", () => {
  it("shows estimate and condition", () => {
    const { rerender } = render(<TradeInValueEstimateRow device="Phone 12" estimate="$120 to $150" grade="good" />);
    expect(screen.getByText("Estimate $120 to $150")).toBeInTheDocument();
    expect(screen.getByText("Good condition")).toBeInTheDocument();
    rerender(<TradeInValueEstimateRow device="x" estimate="y" grade="likeNew" />);
    expect(screen.getByText("Like new")).toBeInTheDocument();
    rerender(<TradeInValueEstimateRow device="x" estimate="y" grade="worn" />);
    expect(screen.getByText("Worn")).toBeInTheDocument();
  });
});
describe("RepairReadyByChip", () => {
  it("says Ready by or Delayed", () => {
    const { rerender } = render(<RepairReadyByChip readyBy="5 pm today" />);
    expect(screen.getByText("Ready by 5 pm today")).toBeInTheDocument();
    rerender(<RepairReadyByChip readyBy="Tue 11 am" delayed />);
    expect(screen.getByText("Delayed, now Tue 11 am")).toBeInTheDocument();
  });
});
describe("WaterDamageIndicatorRow", () => {
  it("writes each state", () => {
    const { rerender } = render(<WaterDamageIndicatorRow state="triggered" />);
    expect(screen.getByText("Triggered")).toBeInTheDocument();
    rerender(<WaterDamageIndicatorRow state="clear" />);
    expect(screen.getByText("Not triggered")).toBeInTheDocument();
    rerender(<WaterDamageIndicatorRow state="unchecked" />);
    expect(screen.getByText("Not checked")).toBeInTheDocument();
  });
});
describe("TechnicianBenchAssignmentRow", () => {
  it("writes each status", () => {
    const { rerender } = render(<TechnicianBenchAssignmentRow technician="Dee" bench="Bench 3" status="waiting" />);
    expect(screen.getByText("Waiting")).toBeInTheDocument();
    expect(screen.getByText("Bench 3")).toBeInTheDocument();
    rerender(<TechnicianBenchAssignmentRow technician="Dee" bench="Bench 3" status="working" />);
    expect(screen.getByText("Working")).toBeInTheDocument();
    rerender(<TechnicianBenchAssignmentRow technician="Dee" bench="Bench 3" status="done" />);
    expect(screen.getByText("Done")).toBeInTheDocument();
  });
});
describe("PartGradeChoiceRow", () => {
  it("is a radio group with prices", () => {
    const f = vi.fn();
    render(<PartGradeChoiceRow value="original" originalPrice="$89.00" compatiblePrice="$55.00" onValueChange={f} />);
    expect(screen.getByRole("radio", { name: /Original part/ })).toHaveAttribute("aria-checked", "true");
    expect(screen.getByText("$55.00")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("radio", { name: /Compatible part/ }));
    expect(f).toHaveBeenCalledWith("compatible");
  });
});
describe("RepairPriceApprovalRow", () => {
  it("approves or says Approved", () => {
    const f = vi.fn();
    const { rerender } = render(<RepairPriceApprovalRow total="$119.00" approved={false} onApprove={f} />);
    fireEvent.click(screen.getByRole("button", { name: "Approve quote of $119.00" }));
    expect(f).toHaveBeenCalled();
    rerender(<RepairPriceApprovalRow total="$119.00" approved />);
    expect(screen.getByText("Approved")).toBeInTheDocument();
  });
});
describe("UpdateContactPreferenceRow", () => {
  it("is a radio group", () => {
    const f = vi.fn();
    render(<UpdateContactPreferenceRow value="text" onValueChange={f} />);
    expect(screen.getByRole("radio", { name: "Text" })).toHaveAttribute("aria-checked", "true");
    fireEvent.click(screen.getByRole("radio", { name: "Call" }));
    expect(f).toHaveBeenCalledWith("call");
  });
});
describe("PostRepairFunctionTestRow", () => {
  it("writes each result", () => {
    const { rerender } = render(<PostRepairFunctionTestRow test="Touch response" result="passed" />);
    expect(screen.getByText("Passed")).toBeInTheDocument();
    rerender(<PostRepairFunctionTestRow test="x" result="failed" />);
    expect(screen.getByText("Failed")).toBeInTheDocument();
    rerender(<PostRepairFunctionTestRow test="x" result="notTested" />);
    expect(screen.getByText("Not tested")).toBeInTheDocument();
  });
});
describe("DeviceRepairHistoryRow", () => {
  it("shows repair, date and who", () => {
    render(<DeviceRepairHistoryRow repair="Battery replaced" date="Aug 2025" by="This shop" />);
    expect(screen.getByText("Battery replaced")).toBeInTheDocument();
    expect(screen.getByText("Aug 2025 · This shop")).toBeInTheDocument();
  });
});
