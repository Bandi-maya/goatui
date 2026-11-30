import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { MotionVoteTallyRow } from "../src/components/motion-vote-tally-row";
import { QuorumStatusTile } from "../src/components/quorum-status-tile";
import { MinutesApprovalStatusRow } from "../src/components/minutes-approval-status-row";
import { ConflictDeclarationRow } from "../src/components/conflict-declaration-row";
import { TreasurerReportSummaryTile } from "../src/components/treasurer-report-summary-tile";
import { MeetingAttendanceChip } from "../src/components/meeting-attendance-chip";
import { ResolutionDraftStatusRow } from "../src/components/resolution-draft-status-row";
import { ProxyVoteRow } from "../src/components/proxy-vote-row";
import { BoardTermExpiryRow } from "../src/components/board-term-expiry-row";
import { PolicyReviewDueRow } from "../src/components/policy-review-due-row";
import { RestrictedFundBalanceTile } from "../src/components/restricted-fund-balance-tile";
import { AuditFindingRow } from "../src/components/audit-finding-row";

describe("MotionVoteTallyRow", () => {
  it("shows outcome and counts", () => {
    const { rerender } = render(<MotionVoteTallyRow inFavor={7} against={1} abstain={1} />);
    expect(screen.getByText("Carried")).toBeTruthy();
    expect(screen.getByRole("img", { name: "7 for, 1 against, 1 abstain" })).toBeTruthy();
    rerender(<MotionVoteTallyRow inFavor={2} against={5} abstain={0} />);
    expect(screen.getByText("Failed")).toBeTruthy();
  });
});
describe("QuorumStatusTile", () => {
  it("flags quorum met and short", () => {
    const { rerender } = render(<QuorumStatusTile present={6} required={5} totalMembers={9} />);
    expect(screen.getByText("Quorum met")).toBeTruthy();
    rerender(<QuorumStatusTile present={3} required={5} totalMembers={9} />);
    expect(screen.getByText("2 more needed")).toBeTruthy();
  });
});
describe("MinutesApprovalStatusRow", () => {
  it("approve only when circulated", () => {
    const onApprove = vi.fn();
    const { rerender } = render(<MinutesApprovalStatusRow status="circulated" onApprove={onApprove} />);
    fireEvent.click(screen.getByRole("button", { name: "Approve" }));
    expect(onApprove).toHaveBeenCalledOnce();
    rerender(<MinutesApprovalStatusRow status="approved" onApprove={onApprove} />);
    expect(screen.queryByRole("button", { name: "Approve" })).toBeNull();
  });
});
describe("ConflictDeclarationRow", () => {
  it("shows recused state", () => {
    const { rerender } = render(<ConflictDeclarationRow recused />);
    expect(screen.getByText("Recused")).toBeTruthy();
    rerender(<ConflictDeclarationRow recused={false} />);
    expect(screen.getByText("Voting")).toBeTruthy();
  });
});
describe("TreasurerReportSummaryTile", () => {
  it("computes net", () => {
    render(<TreasurerReportSummaryTile monthIncome={1000} monthExpense={400} />);
    expect(screen.getByText("+600")).toBeTruthy();
  });
});
describe("MeetingAttendanceChip", () => {
  it("shows name and state", () => {
    render(<MeetingAttendanceChip name="Arvind Kulkarni" state="remote" />);
    expect(screen.getByText("Arvind Kulkarni")).toBeTruthy();
    expect(screen.getByText("Remote")).toBeTruthy();
  });
});
describe("ResolutionDraftStatusRow", () => {
  it("progressbar reflects stage", () => {
    render(<ResolutionDraftStatusRow title="Adopt policy" stage="ready-to-vote" />);
    const bar = screen.getByRole("progressbar");
    expect(bar.getAttribute("aria-valuenow")).toBe("3");
    expect(bar.getAttribute("aria-label")).toContain("Ready to vote");
  });
});
describe("ProxyVoteRow", () => {
  it("shows scope and note for a single motion", () => {
    const { rerender } = render(<ProxyVoteRow scope="motion" motionNote="Budget motion only" />);
    expect(screen.getByText("One motion")).toBeTruthy();
    expect(screen.getByText("Budget motion only")).toBeTruthy();
    rerender(<ProxyVoteRow scope="meeting" />);
    expect(screen.getByText("Whole meeting")).toBeTruthy();
    expect(screen.queryByText("Budget motion only")).toBeNull();
  });
});
describe("BoardTermExpiryRow", () => {
  it("eligibility depends on terms served", () => {
    const { rerender } = render(<BoardTermExpiryRow termsServed={2} maxTerms={3} />);
    expect(screen.getByText("Can stand again")).toBeTruthy();
    rerender(<BoardTermExpiryRow termsServed={3} maxTerms={3} />);
    expect(screen.getByText("Term limit reached")).toBeTruthy();
  });
});
describe("PolicyReviewDueRow", () => {
  it("shows overdue days", () => {
    const { rerender } = render(<PolicyReviewDueRow overdueDays={0} />);
    expect(screen.getByText("On schedule")).toBeTruthy();
    rerender(<PolicyReviewDueRow overdueDays={21} />);
    expect(screen.getByText("21 days overdue")).toBeTruthy();
  });
});
describe("RestrictedFundBalanceTile", () => {
  it("sums and splits", () => {
    render(<RestrictedFundBalanceTile restricted={250} unrestricted={750} />);
    expect(screen.getByText("1,000")).toBeTruthy();
    expect(screen.getByRole("img", { name: "25% restricted" })).toBeTruthy();
  });
});
describe("AuditFindingRow", () => {
  it("shows severity and response", () => {
    render(<AuditFindingRow severity="high" response="open" />);
    expect(screen.getByText("High")).toBeTruthy();
    expect(screen.getByText("No response yet")).toBeTruthy();
  });
});
