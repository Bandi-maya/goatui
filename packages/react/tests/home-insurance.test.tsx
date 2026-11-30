import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { PolicyRenewalCountdownTile, ClaimPhotoEvidenceSlotRow, ApplianceWarrantyExpiryRow, DeductibleRemainingTile, CoverageLimitBarRow, AdjusterVisitAppointmentRow, PremiumPaymentHistoryRow, ReceiptVaultItemRow, ExclusionNoteRow, ClaimPayoutTimelineRow, HomeInventoryValueTile, PolicyDocumentDownloadRow } from "../src";

describe("PolicyRenewalCountdownTile", () => {
  it("writes days left, today and overdue", () => {
    const { rerender } = render(<PolicyRenewalCountdownTile daysLeft={21} renewsOn="Mar 14" />);
    expect(screen.getByText("21 days left")).toBeInTheDocument();
    expect(screen.getByText("Renews Mar 14")).toBeInTheDocument();
    rerender(<PolicyRenewalCountdownTile daysLeft={1} />);
    expect(screen.getByText("1 day left")).toBeInTheDocument();
    rerender(<PolicyRenewalCountdownTile daysLeft={0} />);
    expect(screen.getByText("Renews today")).toBeInTheDocument();
    rerender(<PolicyRenewalCountdownTile daysLeft={-2} />);
    expect(screen.getByText("Overdue 2 days")).toBeInTheDocument();
  });
});
describe("ClaimPhotoEvidenceSlotRow", () => {
  it("adds a missing photo", () => {
    const f = vi.fn();
    const { rerender } = render(<ClaimPhotoEvidenceSlotRow slotName="Ceiling, wide shot" filled={false} onAdd={f} />);
    expect(screen.getByText("Missing")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Add photo for Ceiling, wide shot" }));
    expect(f).toHaveBeenCalled();
    rerender(<ClaimPhotoEvidenceSlotRow slotName="Ceiling, wide shot" filled fileName="ceiling-1.jpg" onAdd={f} />);
    expect(screen.getByText("Added")).toBeInTheDocument();
    expect(screen.getByText("ceiling-1.jpg")).toBeInTheDocument();
    expect(screen.queryByRole("button")).toBeNull();
  });
});
describe("ApplianceWarrantyExpiryRow", () => {
  it("writes each state", () => {
    const { rerender } = render(<ApplianceWarrantyExpiryRow appliance="Dishwasher" daysLeft={200} />);
    expect(screen.getByText("Covered")).toBeInTheDocument();
    expect(screen.getByText("Ends in 200 days")).toBeInTheDocument();
    rerender(<ApplianceWarrantyExpiryRow appliance="Dishwasher" daysLeft={20} />);
    expect(screen.getByText("Ends soon")).toBeInTheDocument();
    rerender(<ApplianceWarrantyExpiryRow appliance="Dishwasher" daysLeft={0} />);
    expect(screen.getByText("Ends today")).toBeInTheDocument();
    rerender(<ApplianceWarrantyExpiryRow appliance="Dishwasher" daysLeft={-1} />);
    expect(screen.getByText("Ended 1 day ago")).toBeInTheDocument();
    expect(screen.getByText("Expired")).toBeInTheDocument();
  });
});
describe("DeductibleRemainingTile", () => {
  it("shows what is left and when met", () => {
    const { rerender } = render(<DeductibleRemainingTile paid={650} total={1000} />);
    expect(screen.getByText("$350 left")).toBeInTheDocument();
    expect(screen.getByText("$650 of $1,000")).toBeInTheDocument();
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "650");
    rerender(<DeductibleRemainingTile paid={1200} total={1000} />);
    expect(screen.getByText("Deductible met")).toBeInTheDocument();
    expect(screen.getByText("$1,000 of $1,000")).toBeInTheDocument();
    rerender(<DeductibleRemainingTile paid={100} total={500} format={(n) => `${n} EUR`} />);
    expect(screen.getByText("400 EUR left")).toBeInTheDocument();
  });
});
describe("CoverageLimitBarRow", () => {
  it("flags near and at limit", () => {
    const { rerender } = render(<CoverageLimitBarRow coverage="Jewelry" used={12000} limit={50000} />);
    expect(screen.getByText("$12,000 of $50,000 used")).toBeInTheDocument();
    expect(screen.queryByText("Near limit")).toBeNull();
    rerender(<CoverageLimitBarRow coverage="Jewelry" used={46000} limit={50000} />);
    expect(screen.getByText("Near limit")).toBeInTheDocument();
    rerender(<CoverageLimitBarRow coverage="Jewelry" used={50000} limit={50000} />);
    expect(screen.getByText("At limit")).toBeInTheDocument();
  });
});
describe("AdjusterVisitAppointmentRow", () => {
  it("writes each status", () => {
    const { rerender } = render(<AdjusterVisitAppointmentRow adjuster="Lena Park" when="Tue, 10 am to noon" status="scheduled" />);
    expect(screen.getByText("Visit with Lena Park")).toBeInTheDocument();
    expect(screen.getByText("Scheduled")).toBeInTheDocument();
    rerender(<AdjusterVisitAppointmentRow adjuster="Lena Park" when="x" status="completed" />);
    expect(screen.getByText("Completed")).toBeInTheDocument();
    rerender(<AdjusterVisitAppointmentRow adjuster="Lena Park" when="x" status="canceled" />);
    expect(screen.getByText("Canceled")).toBeInTheDocument();
    expect(screen.queryByRole("button")).toBeNull();
  });
});
describe("PremiumPaymentHistoryRow", () => {
  it("writes each status", () => {
    const { rerender } = render(<PremiumPaymentHistoryRow date="Feb 1" amount="$112.40" status="paid" />);
    expect(screen.getByText("Paid")).toBeInTheDocument();
    expect(screen.getByText("$112.40")).toBeInTheDocument();
    rerender(<PremiumPaymentHistoryRow date="Mar 1" amount="$112.40" status="due" />);
    expect(screen.getByText("Due")).toBeInTheDocument();
    rerender(<PremiumPaymentHistoryRow date="Mar 1" amount="$112.40" status="late" />);
    expect(screen.getByText("Late")).toBeInTheDocument();
  });
});
describe("ReceiptVaultItemRow", () => {
  it("opens a saved receipt", () => {
    const f = vi.fn();
    const { rerender } = render(<ReceiptVaultItemRow item="Fridge" detail="Hartley's, Jun 2" amount="$899.00" hasFile onOpen={f} />);
    expect(screen.getByText("Hartley's, Jun 2 \u00b7 $899.00")).toBeInTheDocument();
    expect(screen.getByText("Receipt saved")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Open receipt for Fridge" }));
    expect(f).toHaveBeenCalled();
    rerender(<ReceiptVaultItemRow item="Fridge" hasFile={false} onOpen={f} />);
    expect(screen.getByText("No receipt")).toBeInTheDocument();
    expect(screen.queryByRole("button")).toBeNull();
  });
});
describe("ExclusionNoteRow", () => {
  it("always says Not covered", () => {
    render(<ExclusionNoteRow topic="Flood damage" note="Needs a separate flood policy." />);
    expect(screen.getByText("Flood damage")).toBeInTheDocument();
    expect(screen.getByText("Not covered")).toBeInTheDocument();
    expect(screen.getByText("Needs a separate flood policy.")).toBeInTheDocument();
  });
});
describe("ClaimPayoutTimelineRow", () => {
  it("marks Done, Next and Waiting", () => {
    render(<ClaimPayoutTimelineRow steps={[{ label: "Claim filed", date: "Mar 3", done: true }, { label: "Adjuster review", done: false }, { label: "Payout sent", done: false }]} />);
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
    expect(screen.getByText("Done, Mar 3")).toBeInTheDocument();
    expect(screen.getByText("Next")).toBeInTheDocument();
    expect(screen.getByText("Waiting")).toBeInTheDocument();
  });
});
describe("HomeInventoryValueTile", () => {
  it("shows total and item count", () => {
    const { rerender } = render(<HomeInventoryValueTile total="$48,200" items={132} updated="Jan 9" />);
    expect(screen.getByText("$48,200")).toBeInTheDocument();
    expect(screen.getByText("132 items \u00b7 Jan 9")).toBeInTheDocument();
    rerender(<HomeInventoryValueTile total="$10" items={1} />);
    expect(screen.getByText("1 item")).toBeInTheDocument();
  });
});
describe("PolicyDocumentDownloadRow", () => {
  it("downloads", () => {
    const f = vi.fn();
    render(<PolicyDocumentDownloadRow name="Policy schedule 2026" meta="PDF, 2.1 MB" onDownload={f} />);
    fireEvent.click(screen.getByRole("button", { name: "Download Policy schedule 2026" }));
    expect(f).toHaveBeenCalled();
    expect(screen.getByText("PDF, 2.1 MB")).toBeInTheDocument();
  });
});
