import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { ApplicantPipelineRow } from "../src/components/applicant-pipeline-row";
import { SalaryRangeChip } from "../src/components/salary-range-chip";
import { CompanyProfileCard } from "../src/components/company-profile-card";
import { CandidateScorecard } from "../src/components/candidate-scorecard";
import { InterviewSlotPicker } from "../src/components/interview-slot-picker";
import { PipelineStageBar } from "../src/components/pipeline-stage-bar";
import { OfferSummaryCard } from "../src/components/offer-summary-card";

describe("ApplicantPipelineRow", () => {
  it("advances through stages and stops at the last", () => {
    const onStageChange = vi.fn();
    render(<ApplicantPipelineRow name="Asha Rao" role="Designer" stages={["Applied", "Screen", "Offer"]} onStageChange={onStageChange} defaultStage={1} />);
    expect(screen.getByText("Screen").closest("li")).toHaveAttribute("aria-current", "step");
    fireEvent.click(screen.getByRole("button", { name: "Advance Asha Rao" }));
    expect(onStageChange).toHaveBeenCalledWith(2);
    expect(screen.getByRole("button", { name: "Advance Asha Rao" })).toBeDisabled();
  });
  it("shows rejected and hides actions", () => {
    render(<ApplicantPipelineRow name="Sam Cole" role="PM" stages={["A", "B"]} rejected />);
    expect(screen.getByRole("status")).toHaveTextContent("Rejected");
    expect(screen.queryByRole("button")).toBeNull();
  });
  it("calls onReject", () => {
    const onReject = vi.fn();
    render(<ApplicantPipelineRow name="Sam Cole" role="PM" stages={["A", "B"]} onReject={onReject} />);
    fireEvent.click(screen.getByRole("button", { name: "Reject Sam Cole" }));
    expect(onReject).toHaveBeenCalled();
  });
});

describe("SalaryRangeChip", () => {
  it("formats the range and compares to the market", () => {
    render(<SalaryRangeChip min={90000} max={120000} market={{ low: 70000, high: 100000 }} />);
    expect(screen.getByLabelText("$90k to $120k / yr, above market")).toBeInTheDocument();
  });
  it("works without a market", () => {
    render(<SalaryRangeChip min={38} max={46} currency="Rs " period="mo" />);
    expect(screen.getByLabelText("Rs 38 to Rs 46 / mo")).toBeInTheDocument();
  });
});

describe("CompanyProfileCard", () => {
  it("toggles follow and opens jobs", () => {
    const onViewJobs = vi.fn();
    const onFollowingChange = vi.fn();
    render(<CompanyProfileCard name="Fieldnote" rating={4.6} openRoles={3} tags={["Design"]} onViewJobs={onViewJobs} onFollowingChange={onFollowingChange} />);
    fireEvent.click(screen.getByRole("button", { name: "3 open roles" }));
    expect(onViewJobs).toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Follow" }));
    expect(onFollowingChange).toHaveBeenCalledWith(true);
    expect(screen.getByLabelText("Rated 4.6 out of 5")).toBeInTheDocument();
  });
});

describe("CandidateScorecard", () => {
  const criteria = [{ id: "a", label: "Craft" }, { id: "b", label: "Communication" }];
  it("averages scores and unlocks submit once all are rated", () => {
    const onSubmit = vi.fn();
    render(<CandidateScorecard candidate="Maya Rao" criteria={criteria} onSubmit={onSubmit} />);
    const submit = screen.getByRole("button", { name: "Submit scorecard" });
    expect(submit).toBeDisabled();
    fireEvent.click(screen.getByRole("radio", { name: "Craft: 4" }));
    expect(submit).toBeDisabled();
    fireEvent.click(screen.getByRole("radio", { name: "Communication: 2" }));
    expect(screen.getByRole("status")).toHaveTextContent("3.0");
    fireEvent.click(submit);
    expect(onSubmit).toHaveBeenCalledWith({ a: 4, b: 2 }, 3);
  });
});

describe("InterviewSlotPicker", () => {
  const slots = [{ id: "1", day: "Mon", time: "10:00" }, { id: "2", day: "Tue", time: "14:00" }];
  it("selects with arrow keys and confirms", () => {
    const onConfirm = vi.fn();
    render(<InterviewSlotPicker slots={slots} defaultValue="1" onConfirm={onConfirm} />);
    fireEvent.keyDown(screen.getByRole("radio", { name: /Mon/ }), { key: "ArrowDown" });
    expect(screen.getByRole("radio", { name: /Tue/ })).toHaveAttribute("aria-checked", "true");
    fireEvent.click(screen.getByRole("button", { name: "Confirm" }));
    expect(onConfirm).toHaveBeenCalledWith(slots[1]);
  });
  it("keeps confirm disabled until a slot is picked", () => {
    render(<InterviewSlotPicker slots={slots} />);
    expect(screen.getByRole("button", { name: "Confirm" })).toBeDisabled();
  });
});

describe("PipelineStageBar", () => {
  it("shows step conversion", () => {
    render(<PipelineStageBar stages={[{ label: "Applied", count: 100 }, { label: "Screen", count: 40 }]} />);
    expect(screen.getByText(/40 · 40% of applied/)).toBeInTheDocument();
    expect(screen.getByRole("meter", { name: "Screen count" })).toHaveAttribute("aria-valuenow", "40");
  });
});

describe("OfferSummaryCard", () => {
  it("totals the parts and routes the decision", () => {
    const onAccept = vi.fn();
    const onDecline = vi.fn();
    render(<OfferSummaryCard role="Designer" company="Fieldnote" items={[{ label: "Base", amount: 100000 }, { label: "Bonus", amount: 10000 }]} onAccept={onAccept} onDecline={onDecline} />);
    expect(screen.getByText("$110,000")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Accept" }));
    fireEvent.click(screen.getByRole("button", { name: "Decline" }));
    expect(onAccept).toHaveBeenCalled();
    expect(onDecline).toHaveBeenCalled();
  });
});
