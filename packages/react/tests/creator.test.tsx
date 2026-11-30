import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { LessonPublishRow } from "../src/components/lesson-publish-row";
import { CompletionFunnelTile } from "../src/components/completion-funnel-tile";
import { RevenueWeekTile } from "../src/components/revenue-week-tile";
import { RatingBreakdownRow } from "../src/components/rating-breakdown-row";
import { CouponUsageRow } from "../src/components/coupon-usage-row";
import { DripScheduleRow } from "../src/components/drip-schedule-row";
import { QuestionInboxRow } from "../src/components/question-inbox-row";
import { VideoUploadRow } from "../src/components/video-upload-row";
import { RefundRequestRow } from "../src/components/refund-request-row";
import { CohortCountdownTile } from "../src/components/cohort-countdown-tile";
import { CertificateIssuedRow } from "../src/components/certificate-issued-row";
import { ModuleOutlineRow } from "../src/components/module-outline-row";

describe("course creator family", () => {
  it("LessonPublishRow words each state and hides Publish now once live", () => {
    const fn = vi.fn();
    const { rerender } = render(<LessonPublishRow lesson="L" module="M" length="8:20" status="draft" onPublish={fn} />);
    expect(screen.getByText("Draft")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Publish now" }));
    expect(fn).toHaveBeenCalledTimes(1);
    rerender(<LessonPublishRow lesson="L" module="M" length="8:20" status="scheduled" publishOn="Mon 9 Dec" />);
    expect(screen.getByText("Scheduled for Mon 9 Dec")).toBeTruthy();
    rerender(<LessonPublishRow lesson="L" module="M" length="8:20" status="published" />);
    expect(screen.getByText("Published")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
  });
  it("CompletionFunnelTile writes counts, shares and the finish rate", () => {
    render(<CompletionFunnelTile course="C" stages={[{ label: "Enrolled", count: 200 }, { label: "Half", count: 100 }, { label: "Done", count: 50 }]} />);
    expect(screen.getByText("200 (100%)")).toBeTruthy();
    expect(screen.getByText("100 (50%)")).toBeTruthy();
    expect(screen.getByText("25% of enrolled students finish")).toBeTruthy();
  });
  it("RevenueWeekTile totals the week, marks the best day and words the change", () => {
    const days = [{ label: "Mon", amount: 100 }, { label: "Tue", amount: 300 }];
    const { rerender } = render(<RevenueWeekTile days={days} previousTotal={200} />);
    expect(screen.getByText("$400")).toBeTruthy();
    expect(screen.getByText("Up 100% on last week")).toBeTruthy();
    expect(screen.getByLabelText("Tue: $300, best day")).toBeTruthy();
    rerender(<RevenueWeekTile days={days} previousTotal={800} />);
    expect(screen.getByText("Down 50% on last week")).toBeTruthy();
    rerender(<RevenueWeekTile days={days} previousTotal={400} />);
    expect(screen.getByText("Same as last week")).toBeTruthy();
  });
  it("RatingBreakdownRow computes the average and each share", () => {
    render(<RatingBreakdownRow course="C" counts={[3, 1, 0, 0, 0]} />);
    expect(screen.getByText("4.8")).toBeTruthy();
    expect(screen.getByText(/4 reviews/)).toBeTruthy();
    expect(screen.getByLabelText("5 stars: 3 reviews, 75%")).toBeTruthy();
    expect(screen.getByLabelText("1 stars: 0 reviews, 0%")).toBeTruthy();
  });
  it("CouponUsageRow words active, soon, used up and expired", () => {
    const { rerender } = render(<CouponUsageRow code="A" discount="10% off" used={42} limit={100} expiresIn={20} />);
    expect(screen.getByText("Active")).toBeTruthy();
    expect(screen.getByText("42 of 100 used")).toBeTruthy();
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("42");
    rerender(<CouponUsageRow code="A" discount="x" used={42} limit={100} expiresIn={3} />);
    expect(screen.getByText("Expires in 3 days")).toBeTruthy();
    rerender(<CouponUsageRow code="A" discount="x" used={100} limit={100} expiresIn={3} />);
    expect(screen.getByText("Used up")).toBeTruthy();
    rerender(<CouponUsageRow code="A" discount="x" used={5} limit={100} expiresIn={0} />);
    expect(screen.getByText("Expired")).toBeTruthy();
  });
  it("DripScheduleRow counts open lessons and names the next unlock", () => {
    const r = [{ label: "One", day: 0 }, { label: "Two", day: 7 }, { label: "Three", day: 14 }];
    const { rerender } = render(<DripScheduleRow name="Weekly" releases={r} daysIn={9} />);
    expect(screen.getByText("2 of 3 lessons open")).toBeTruthy();
    expect(screen.getByText("Next unlock: Three in 5 days")).toBeTruthy();
    expect(screen.getByLabelText("Three: day 14, locked")).toBeTruthy();
    rerender(<DripScheduleRow name="Weekly" releases={r} daysIn={20} />);
    expect(screen.getByText("Everything is open")).toBeTruthy();
  });
  it("QuestionInboxRow toggles answered and tells the parent", () => {
    const fn = vi.fn();
    render(<QuestionInboxRow student="Priya" lesson="L" asked="2 hours ago" question="Why?" onAnsweredChange={fn} />);
    expect(screen.getByText("Unanswered")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Mark as answered" }));
    expect(screen.getByText("Answered")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Answered, mark as open" }).getAttribute("aria-pressed")).toBe("true");
    expect(fn).toHaveBeenCalledWith(true);
  });
  it("VideoUploadRow words each state and offers Retry upload only on failure", () => {
    const fn = vi.fn();
    const { rerender } = render(<VideoUploadRow file="a.mp4" sizeMb={412} percent={64} state="uploading" />);
    expect(screen.getByText("Uploading, 64% of 412 MB")).toBeTruthy();
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("64");
    expect(screen.queryByRole("button")).toBeNull();
    rerender(<VideoUploadRow file="a.mp4" sizeMb={412} percent={100} state="processing" />);
    expect(screen.getByText("Processing video")).toBeTruthy();
    rerender(<VideoUploadRow file="a.mp4" sizeMb={412} percent={100} state="done" />);
    expect(screen.getByText("Ready to use")).toBeTruthy();
    rerender(<VideoUploadRow file="a.mp4" sizeMb={412} percent={37} state="failed" onRetry={fn} />);
    expect(screen.getByText("Failed at 37%")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Retry upload" }));
    expect(fn).toHaveBeenCalledTimes(1);
  });
  it("RefundRequestRow words the window and records the decision", () => {
    const fn = vi.fn();
    const { rerender } = render(<RefundRequestRow student="Marco" course="C" amount="$49" daysSincePurchase={12} reason="r" onDecisionChange={fn} />);
    expect(screen.getByText("Inside the 30 day window")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Approve refund" }));
    expect(screen.getByText("Refund approved")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
    expect(fn).toHaveBeenCalledWith("approved");
    rerender(<RefundRequestRow student="Lena" course="C" amount="$49" daysSincePurchase={41} reason="r" decision="declined" />);
    expect(screen.getByText("Outside the 30 day window")).toBeTruthy();
    expect(screen.getByText("Refund declined")).toBeTruthy();
  });
  it("CohortCountdownTile words the stage and the seats", () => {
    const { rerender } = render(<CohortCountdownTile cohort="Spring" starts="Mon" daysLeft={12} enrolled={34} seats={40} />);
    expect(screen.getByText("6 seats left", { exact: false })).toBeTruthy();
    expect(screen.queryByText("Final week")).toBeNull();
    rerender(<CohortCountdownTile cohort="Spring" starts="Mon" daysLeft={4} enrolled={40} seats={40} />);
    expect(screen.getByText("Final week")).toBeTruthy();
    expect(screen.getByText("40 of 40 seats taken, Full")).toBeTruthy();
    rerender(<CohortCountdownTile cohort="Spring" starts="Mon" daysLeft={0} enrolled={1} seats={40} />);
    expect(screen.getByText("Starts today")).toBeTruthy();
    rerender(<CohortCountdownTile cohort="Spring" starts="Mon" daysLeft={-2} enrolled={1} seats={40} />);
    expect(screen.getByText("Started")).toBeTruthy();
  });
  it("CertificateIssuedRow words delivery and fires Send email once", () => {
    const fn = vi.fn();
    const { rerender } = render(<CertificateIssuedRow student="Aiko" course="C" issuedOn="2 Dec" grade={92} emailed={false} onSend={fn} />);
    expect(screen.getByText("Not emailed yet")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Send email" }));
    expect(fn).toHaveBeenCalledTimes(1);
    rerender(<CertificateIssuedRow student="Aiko" course="C" issuedOn="2 Dec" grade={92} emailed />);
    expect(screen.getByText("Emailed")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
  });
  it("ModuleOutlineRow summarises, then opens with a chevron button", () => {
    render(<ModuleOutlineRow module="Module 2" lessons={[{ title: "One", minutes: 8, published: true }, { title: "Two", minutes: 6, published: false }]} />);
    expect(screen.getByText("2 lessons, 14 min, 1 draft")).toBeTruthy();
    const b = screen.getByRole("button");
    expect(b.getAttribute("aria-expanded")).toBe("false");
    expect(screen.queryByText("One")).toBeNull();
    fireEvent.click(b);
    expect(b.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByText("Draft")).toBeTruthy();
    expect(screen.getByText("Published")).toBeTruthy();
  });
  it("forwards refs and className", () => {
    const r = React.createRef<HTMLDivElement>();
    render(<CertificateIssuedRow ref={r} student="a" course="b" issuedOn="c" grade={1} emailed className="zz" />);
    expect(r.current?.className).toContain("zz");
  });
});
