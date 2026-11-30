import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CandidateCard } from "../src/components/candidate-card";
import { PipelineColumnHeader } from "../src/components/pipeline-column-header";
import { InterviewSlotRow } from "../src/components/interview-slot-row";
import { ScorecardRatingRow } from "../src/components/scorecard-rating-row";
import { JobPostingCard } from "../src/components/job-posting-card";
import { OfferStatusCard } from "../src/components/offer-status-card";
import { ResumePreviewFrame } from "../src/components/resume-preview-frame";
import { CandidateCompareRow } from "../src/components/candidate-compare-row";
import { ReferralSourceTile } from "../src/components/referral-source-tile";
import { HiringFunnelStep } from "../src/components/hiring-funnel-step";
import { InterviewerAvailabilityGrid } from "../src/components/interviewer-availability-grid";
import { RejectionReasonPicker } from "../src/components/rejection-reason-picker";

describe("CandidateCard", () => {
  it("names the stage and selects", async () => {
    const onSelect = vi.fn();
    render(<CandidateCard name="Ana Ruiz" role="Designer" stage="interview" daysInStage={1} onSelect={onSelect} />);
    expect(screen.getByText("Interview")).toBeInTheDocument();
    expect(screen.getByText(/1 day in stage/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button"));
    expect(onSelect).toHaveBeenCalled();
  });
});

describe("PipelineColumnHeader", () => {
  it("shows count, limit and toggles", async () => {
    const onToggle = vi.fn(), onAdd = vi.fn();
    render(<PipelineColumnHeader title="Interview" count={5} limit={5} onToggle={onToggle} onAdd={onAdd} />);
    expect(screen.getByLabelText("5 candidates of 5, at limit")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Collapse Interview" }));
    expect(onToggle).toHaveBeenCalled();
    await userEvent.click(screen.getByRole("button", { name: "Add candidate to Interview" }));
    expect(onAdd).toHaveBeenCalled();
  });
});

describe("InterviewSlotRow", () => {
  it("books then releases", async () => {
    const onBook = vi.fn(), onRelease = vi.fn();
    render(<InterviewSlotRow time="Tue 10:00" interviewer="Bo" onBook={onBook} onRelease={onRelease} />);
    await userEvent.click(screen.getByRole("button", { name: "Book Tue 10:00 with Bo" }));
    expect(screen.getByRole("status")).toHaveTextContent("Booked");
    await userEvent.click(screen.getByRole("button", { name: "Release Tue 10:00 with Bo" }));
    expect(onRelease).toHaveBeenCalled();
    expect(screen.getByRole("status")).toHaveTextContent("Open");
  });
});

describe("ScorecardRatingRow", () => {
  it("rates by click and arrow keys", async () => {
    const onValueChange = vi.fn();
    render(<ScorecardRatingRow label="Communication" onValueChange={onValueChange} />);
    expect(screen.getByRole("status")).toHaveTextContent("Not rated");
    await userEvent.click(screen.getByRole("radio", { name: "4, Yes" }));
    expect(onValueChange).toHaveBeenLastCalledWith(4);
    expect(screen.getByRole("status")).toHaveTextContent("4 of 5: Yes");
    await userEvent.keyboard("{ArrowRight}");
    expect(onValueChange).toHaveBeenLastCalledWith(5);
    await userEvent.keyboard("{ArrowLeft}");
    expect(onValueChange).toHaveBeenLastCalledWith(4);
  });
});

describe("JobPostingCard", () => {
  it("moves through publish, pause, resume", async () => {
    const onStatusChange = vi.fn();
    render(<JobPostingCard title="Designer" applicants={10} onStatusChange={onStatusChange} />);
    await userEvent.click(screen.getByRole("button", { name: "Publish" }));
    expect(screen.getByRole("status")).toHaveTextContent("Open");
    await userEvent.click(screen.getByRole("button", { name: "Pause" }));
    expect(onStatusChange).toHaveBeenLastCalledWith("paused");
    await userEvent.click(screen.getByRole("button", { name: "Resume" }));
    expect(screen.getByRole("status")).toHaveTextContent("Open");
  });
});

describe("OfferStatusCard", () => {
  it("sends then withdraws", async () => {
    const onSend = vi.fn(), onWithdraw = vi.fn();
    render(<OfferStatusCard candidate="Ana" role="Designer" expires="Fri" onSend={onSend} onWithdraw={onWithdraw} />);
    await userEvent.click(screen.getByRole("button", { name: "Send offer" }));
    expect(screen.getByRole("status")).toHaveTextContent("Sent, waiting for reply, expires Fri");
    await userEvent.click(screen.getByRole("button", { name: "Withdraw offer" }));
    expect(onWithdraw).toHaveBeenCalled();
    expect(screen.getByRole("status")).toHaveTextContent("Withdrawn");
  });
});

describe("ResumePreviewFrame", () => {
  it("zooms within limits", async () => {
    render(<ResumePreviewFrame title="Ana CV">Content</ResumePreviewFrame>);
    await userEvent.click(screen.getByRole("button", { name: "Zoom in" }));
    expect(screen.getByText("125%")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Zoom out" }));
    await userEvent.click(screen.getByRole("button", { name: "Zoom out" }));
    await userEvent.click(screen.getByRole("button", { name: "Zoom out" }));
    expect(screen.getByRole("button", { name: "Zoom out" })).toBeDisabled();
    expect(screen.getByText("50%")).toBeInTheDocument();
  });
});

describe("CandidateCompareRow", () => {
  it("names top score and shortlists", async () => {
    const onSelect = vi.fn();
    render(<CandidateCompareRow criteria={["Experience"]} candidates={[{ id: "a", name: "Ana", values: ["6 years"], score: 4.5 }, { id: "b", name: "Bo", values: ["3 years"], score: 3 }]} onSelect={onSelect} />);
    expect(screen.getByText("Top score")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Shortlist Bo" }));
    expect(onSelect).toHaveBeenCalledWith("b");
    expect(screen.getByRole("button", { name: "Shortlist Bo" })).toHaveTextContent("Shortlisted");
  });
});

describe("ReferralSourceTile", () => {
  it("computes hire rate", () => {
    render(<ReferralSourceTile source="Referral" candidates={40} hires={10} />);
    expect(screen.getByText("10 hired, 25 percent hire rate")).toBeInTheDocument();
  });
});

describe("HiringFunnelStep", () => {
  it("shows conversion", () => {
    render(<HiringFunnelStep stage="Interview" count={20} top={100} previous={50} />);
    expect(screen.getByText("20, 40 percent of previous")).toBeInTheDocument();
    expect(screen.getByRole("meter")).toHaveAttribute("aria-valuenow", "20");
  });
});

describe("InterviewerAvailabilityGrid", () => {
  it("toggles free cells and marks busy ones", async () => {
    const onChange = vi.fn();
    render(<InterviewerAvailabilityGrid interviewers={[{ id: "a", name: "Ana", free: ["m"] }]} slots={[{ id: "m", label: "Mon 10" }, { id: "t", label: "Tue 10" }]} onChange={onChange} />);
    expect(screen.getByText("Busy")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Ana, Mon 10, free" }));
    expect(onChange).toHaveBeenCalledWith(["a:m"]);
    expect(screen.getByRole("button", { name: "Ana, Mon 10, picked" })).toHaveTextContent("Picked");
  });
});

describe("RejectionReasonPicker", () => {
  it("needs a reason and a note for Other", async () => {
    const onConfirm = vi.fn();
    render(<RejectionReasonPicker reasons={["Skills gap", "Salary"]} onConfirm={onConfirm} />);
    const btn = screen.getByRole("button", { name: "Reject candidate" });
    expect(btn).toBeDisabled();
    await userEvent.click(screen.getByRole("radio", { name: "Other" }));
    expect(btn).toBeDisabled();
    await userEvent.type(screen.getByLabelText("Note"), "Withdrew");
    await userEvent.click(screen.getByRole("checkbox", { name: "Email the candidate" }));
    await userEvent.click(btn);
    expect(onConfirm).toHaveBeenCalledWith({ reason: "Other", note: "Withdrew", sendEmail: false });
    expect(screen.getByRole("status")).toHaveTextContent("Rejection recorded.");
  });
});
