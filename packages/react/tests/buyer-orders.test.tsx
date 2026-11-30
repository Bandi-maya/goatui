import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { DeliveryEstimateChip, SellerMessageRow, OrderIssueReportRow, PackageScanEventRow, ReviewReminderChip, ReturnShippingCostTile, ExchangeRequestStatusRow, SellerResponseTimeChip, BuyerProtectionDateRow, PartialShipmentSplitRow, OrderNumberCopyRow, DeliveryInstructionNoteRowHx as DeliveryInstructionNoteRow} from "../src";

describe("DeliveryEstimateChip", () => {
  it("says Arrives or Running late", () => {
    const { rerender } = render(<DeliveryEstimateChip estimate="Tue, Mar 4 to Thu, Mar 6" />);
    expect(screen.getByText("Arrives Tue, Mar 4 to Thu, Mar 6")).toBeInTheDocument();
    rerender(<DeliveryEstimateChip estimate="Mar 8" late />);
    expect(screen.getByText("Running late, now Mar 8")).toBeInTheDocument();
  });
});
describe("SellerMessageRow", () => {
  it("shows New when unread and replies", () => {
    const f = vi.fn();
    const { rerender } = render(<SellerMessageRow seller="Oak Goods" preview="Your item ships today." time="9:12 am" unread onReply={f} />);
    expect(screen.getByText("New")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Reply to Oak Goods" }));
    expect(f).toHaveBeenCalled();
    rerender(<SellerMessageRow seller="Oak Goods" preview="Your item ships today." />);
    expect(screen.queryByText("New")).toBeNull();
  });
});
describe("OrderIssueReportRow", () => {
  it("writes each status", () => {
    const { rerender } = render(<OrderIssueReportRow issue="Item arrived damaged" status="open" reportedOn="Mar 3" />);
    expect(screen.getByText("Open")).toBeInTheDocument();
    expect(screen.getByText("Reported Mar 3")).toBeInTheDocument();
    rerender(<OrderIssueReportRow issue="Item arrived damaged" status="review" />);
    expect(screen.getByText("In review")).toBeInTheDocument();
    rerender(<OrderIssueReportRow issue="Item arrived damaged" status="resolved" />);
    expect(screen.getByText("Resolved")).toBeInTheDocument();
  });
});
describe("PackageScanEventRow", () => {
  it("marks the latest scan", () => {
    const { rerender } = render(<PackageScanEventRow event="Arrived at sorting facility" place="Denver, CO" time="Mar 3, 6:40 am" latest />);
    expect(screen.getByText("Denver, CO \u00b7 Mar 3, 6:40 am")).toBeInTheDocument();
    expect(screen.getByText("Latest")).toBeInTheDocument();
    rerender(<PackageScanEventRow event="Picked up" time="Mar 2" />);
    expect(screen.queryByText("Latest")).toBeNull();
    expect(screen.getByText("Mar 2")).toBeInTheDocument();
  });
});
describe("ReviewReminderChip", () => {
  it("writes count and days", () => {
    const { rerender } = render(<ReviewReminderChip count={2} daysLeft={5} />);
    expect(screen.getByText("Review 2 items \u00b7 5 days left")).toBeInTheDocument();
    rerender(<ReviewReminderChip count={1} daysLeft={1} />);
    expect(screen.getByText("Review 1 item \u00b7 1 day left")).toBeInTheDocument();
    rerender(<ReviewReminderChip count={3} />);
    expect(screen.getByText("Review 3 items")).toBeInTheDocument();
  });
});
describe("ReturnShippingCostTile", () => {
  it("says Free return or what you pay", () => {
    const { rerender } = render(<ReturnShippingCostTile paidBy="seller" />);
    expect(screen.getByText("Free return")).toBeInTheDocument();
    rerender(<ReturnShippingCostTile paidBy="buyer" cost={6.5} />);
    expect(screen.getByText("You pay $6.50")).toBeInTheDocument();
    expect(screen.getByText("Taken from your refund")).toBeInTheDocument();
  });
});
describe("ExchangeRequestStatusRow", () => {
  it("writes each status", () => {
    const { rerender } = render(<ExchangeRequestStatusRow item="Blue jacket" status="requested" />);
    expect(screen.getByText("Requested")).toBeInTheDocument();
    for (const [s, t] of [["approved", "Approved"], ["shipped", "Replacement shipped"], ["completed", "Completed"], ["declined", "Declined"]] as const) {
      rerender(<ExchangeRequestStatusRow item="Blue jacket" status={s} />);
      expect(screen.getByText(t)).toBeInTheDocument();
    }
  });
});
describe("SellerResponseTimeChip", () => {
  it("writes hours and days", () => {
    const { rerender } = render(<SellerResponseTimeChip hours={0.5} />);
    expect(screen.getByText("Usually replies within an hour")).toBeInTheDocument();
    rerender(<SellerResponseTimeChip hours={4} />);
    expect(screen.getByText("Usually replies in 4 hours")).toBeInTheDocument();
    rerender(<SellerResponseTimeChip hours={48} />);
    expect(screen.getByText("Usually replies in 2 days")).toBeInTheDocument();
  });
});
describe("BuyerProtectionDateRow", () => {
  it("writes active and ended", () => {
    const { rerender } = render(<BuyerProtectionDateRow until="Mar 30" active />);
    expect(screen.getByText("Protected until Mar 30")).toBeInTheDocument();
    expect(screen.getByText("Active")).toBeInTheDocument();
    rerender(<BuyerProtectionDateRow until="Mar 30" active={false} />);
    expect(screen.getByText("Protection ended Mar 30")).toBeInTheDocument();
    expect(screen.getByText("Ended")).toBeInTheDocument();
  });
});
describe("PartialShipmentSplitRow", () => {
  it("writes shipped counts", () => {
    const { rerender } = render(<PartialShipmentSplitRow shipped={2} total={3} />);
    expect(screen.getByText("2 of 3 items shipped")).toBeInTheDocument();
    expect(screen.getByText("1 still to ship")).toBeInTheDocument();
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "2");
    rerender(<PartialShipmentSplitRow shipped={3} total={3} />);
    expect(screen.getByText("All shipped")).toBeInTheDocument();
  });
});
describe("OrderNumberCopyRow", () => {
  it("copies and says Copied", () => {
    const f = vi.fn();
    const { rerender } = render(<OrderNumberCopyRow orderNumber="MK-20931" onCopy={f} />);
    fireEvent.click(screen.getByRole("button", { name: "Copy order number MK-20931" }));
    expect(f).toHaveBeenCalled();
    expect(screen.getByText("Copy")).toBeInTheDocument();
    rerender(<OrderNumberCopyRow orderNumber="MK-20931" copied onCopy={f} />);
    expect(screen.getByText("Copied")).toBeInTheDocument();
  });
});
describe("DeliveryInstructionNoteRow", () => {
  it("shows the note and edits", () => {
    const f = vi.fn();
    render(<DeliveryInstructionNoteRow instruction="Leave at the back door." onEdit={f} />);
    expect(screen.getByText("Leave at the back door.")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Edit delivery instructions" }));
    expect(f).toHaveBeenCalled();
  });
});
