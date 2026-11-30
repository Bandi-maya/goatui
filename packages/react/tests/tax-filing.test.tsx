import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { TaxDocumentChecklistRow, FilingDeadlineCountdownChip, RefundEstimateTile, DeductionCategoryRow, ClientQueryReplyRow, ESignPendingRow, TaxPaymentInstalmentRow, ReceiptUploadStatusRow, QuarterlyEstimateTile, FilingStageTrackerRow, AuditRiskNoteChip, EngagementLetterRow } from "../src";

describe("TaxDocumentChecklistRow", () => {
  it("writes Received or Needed and marks received", () => {
    const f = vi.fn();
    const { rerender } = render(<TaxDocumentChecklistRow document="W-2 from Acme" received={false} note="Due by Mar 1" onMarkReceived={f} />);
    expect(screen.getByText("Needed")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Mark W-2 from Acme received" }));
    expect(f).toHaveBeenCalled();
    rerender(<TaxDocumentChecklistRow document="W-2 from Acme" received onMarkReceived={f} />);
    expect(screen.getByText("Received")).toBeInTheDocument();
    expect(screen.queryByRole("button")).toBeNull();
  });
});
describe("FilingDeadlineCountdownChip", () => {
  it("writes the deadline", () => {
    const { rerender } = render(<FilingDeadlineCountdownChip daysLeft={20} />);
    expect(screen.getByText("Filing due in 20 days")).toBeInTheDocument();
    rerender(<FilingDeadlineCountdownChip daysLeft={1} />);
    expect(screen.getByText("Filing due in 1 day")).toBeInTheDocument();
    rerender(<FilingDeadlineCountdownChip daysLeft={0} />);
    expect(screen.getByText("Filing due today")).toBeInTheDocument();
    rerender(<FilingDeadlineCountdownChip daysLeft={-3} />);
    expect(screen.getByText("Filing overdue 3 days")).toBeInTheDocument();
  });
});
describe("RefundEstimateTile", () => {
  it("says refund or owed and that it is an estimate", () => {
    const { rerender } = render(<RefundEstimateTile amount={1840} />);
    expect(screen.getByText("Estimated refund")).toBeInTheDocument();
    expect(screen.getByText("$1,840")).toBeInTheDocument();
    expect(screen.getByText("Estimate only, not final")).toBeInTheDocument();
    rerender(<RefundEstimateTile amount={-620} />);
    expect(screen.getByText("Estimated tax owed")).toBeInTheDocument();
    expect(screen.getByText("$620")).toBeInTheDocument();
  });
});
describe("DeductionCategoryRow", () => {
  it("writes each status", () => {
    const { rerender } = render(<DeductionCategoryRow category="Home office" amount="$1,240" status="claimed" />);
    expect(screen.getByText("Claimed")).toBeInTheDocument();
    rerender(<DeductionCategoryRow category="Home office" amount="$1,240" status="review" />);
    expect(screen.getByText("Needs review")).toBeInTheDocument();
    rerender(<DeductionCategoryRow category="Home office" amount="$1,240" status="disallowed" />);
    expect(screen.getByText("Not allowed")).toBeInTheDocument();
  });
});
describe("ClientQueryReplyRow", () => {
  it("shows reply or sends a reminder", () => {
    const f = vi.fn();
    const { rerender } = render(<ClientQueryReplyRow question="Was the laptop for work?" answered={false} onReply={f} />);
    expect(screen.getByText("Waiting for client")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Send reminder about: Was the laptop for work?" }));
    expect(f).toHaveBeenCalled();
    rerender(<ClientQueryReplyRow question="Was the laptop for work?" answered reply="Yes, 80 percent." onReply={f} />);
    expect(screen.getByText("Answered")).toBeInTheDocument();
    expect(screen.getByText("Yes, 80 percent.")).toBeInTheDocument();
    expect(screen.queryByRole("button")).toBeNull();
  });
});
describe("ESignPendingRow", () => {
  it("writes signers and reminds", () => {
    const f = vi.fn();
    const { rerender } = render(<ESignPendingRow document="Form 8879" pending={2} onRemind={f} />);
    expect(screen.getByText("Waiting for 2 signers")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Remind signers of Form 8879" }));
    expect(f).toHaveBeenCalled();
    rerender(<ESignPendingRow document="Form 8879" pending={1} />);
    expect(screen.getByText("Waiting for 1 signer")).toBeInTheDocument();
    rerender(<ESignPendingRow document="Form 8879" pending={0} onRemind={f} />);
    expect(screen.getByText("Signed")).toBeInTheDocument();
    expect(screen.queryByRole("button")).toBeNull();
  });
});
describe("TaxPaymentInstalmentRow", () => {
  it("writes each status", () => {
    const { rerender } = render(<TaxPaymentInstalmentRow number={2} total={4} amount="$450.00" dueOn="Jun 15" status="due" />);
    expect(screen.getByText("Instalment 2 of 4")).toBeInTheDocument();
    expect(screen.getByText("$450.00 \u00b7 Jun 15")).toBeInTheDocument();
    expect(screen.getByText("Due")).toBeInTheDocument();
    rerender(<TaxPaymentInstalmentRow number={1} total={4} amount="$450.00" dueOn="Mar 15" status="paid" />);
    expect(screen.getByText("Paid")).toBeInTheDocument();
    rerender(<TaxPaymentInstalmentRow number={1} total={4} amount="$450.00" dueOn="Mar 15" status="overdue" />);
    expect(screen.getByText("Overdue")).toBeInTheDocument();
  });
});
describe("ReceiptUploadStatusRow", () => {
  it("writes each status and retries", () => {
    const f = vi.fn();
    const { rerender } = render(<ReceiptUploadStatusRow fileName="fuel-march.jpg" status="uploading" onRetry={f} />);
    expect(screen.getByText("Uploading")).toBeInTheDocument();
    expect(screen.queryByRole("button")).toBeNull();
    rerender(<ReceiptUploadStatusRow fileName="fuel-march.jpg" status="failed" onRetry={f} />);
    expect(screen.getByText("Upload failed")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Retry upload of fuel-march.jpg" }));
    expect(f).toHaveBeenCalled();
    rerender(<ReceiptUploadStatusRow fileName="fuel-march.jpg" status="uploaded" />);
    expect(screen.getByText("Uploaded")).toBeInTheDocument();
  });
});
describe("QuarterlyEstimateTile", () => {
  it("says Due or Paid", () => {
    const { rerender } = render(<QuarterlyEstimateTile quarter="Q2" amount={1800} dueOn="Jun 15" paid={false} />);
    expect(screen.getByText("Q2 estimate")).toBeInTheDocument();
    expect(screen.getByText("$1,800")).toBeInTheDocument();
    expect(screen.getByText("Due Jun 15")).toBeInTheDocument();
    rerender(<QuarterlyEstimateTile quarter="Q2" amount={1800} dueOn="Jun 15" paid />);
    expect(screen.getByText("Paid")).toBeInTheDocument();
  });
});
describe("FilingStageTrackerRow", () => {
  it("marks Done, Current and Next", () => {
    render(<FilingStageTrackerRow stages={["Documents", "Prepare", "Review", "File"]} current={2} />);
    expect(screen.getAllByRole("listitem")).toHaveLength(4);
    expect(screen.getAllByText("Done")).toHaveLength(2);
    expect(screen.getByText("Current")).toBeInTheDocument();
    expect(screen.getByText("Next")).toBeInTheDocument();
    expect(screen.getByText("Review").closest("li")).toHaveAttribute("aria-current", "step");
  });
});
describe("AuditRiskNoteChip", () => {
  it("writes each level", () => {
    const { rerender } = render(<AuditRiskNoteChip level="low" />);
    expect(screen.getByText("Low audit risk")).toBeInTheDocument();
    rerender(<AuditRiskNoteChip level="medium" />);
    expect(screen.getByText("Medium audit risk")).toBeInTheDocument();
    rerender(<AuditRiskNoteChip level="high" />);
    expect(screen.getByText("High audit risk")).toBeInTheDocument();
  });
});
describe("EngagementLetterRow", () => {
  it("writes each status and opens", () => {
    const f = vi.fn();
    const { rerender } = render(<EngagementLetterRow client="Ruiz Family" status="sent" date="Feb 2" onOpen={f} />);
    expect(screen.getByText("Engagement letter \u00b7 Feb 2")).toBeInTheDocument();
    expect(screen.getByText("Sent")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Open engagement letter for Ruiz Family" }));
    expect(f).toHaveBeenCalled();
    rerender(<EngagementLetterRow client="Ruiz Family" status="signed" />);
    expect(screen.getByText("Signed")).toBeInTheDocument();
    rerender(<EngagementLetterRow client="Ruiz Family" status="draft" />);
    expect(screen.getByText("Draft")).toBeInTheDocument();
  });
});
