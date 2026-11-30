import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PurchaseRequestCard, ApprovalChainStepper, VendorScorecard, QuoteComparisonRow, PoLineItemRow, BudgetRemainingBar, ContractRenewalRow, DeliveryReceiptChecklist, SpendCategoryTile, SupplierOnboardingStep, InvoiceMatchRow, ApprovalDelegationCard } from "../src";

describe("PurchaseRequestCard", () => {
  it("approves", async () => {
    const onApprove = vi.fn();
    render(<PurchaseRequestCard title="Laptops" requester="Ana" amount={5000} onApprove={onApprove} />);
    expect(screen.getByText("$5,000.00")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Approve" }));
    expect(onApprove).toHaveBeenCalled();
    expect(screen.getByRole("status")).toHaveTextContent("Approved");
  });
  it("requires a reason to reject", async () => {
    const onReject = vi.fn();
    render(<PurchaseRequestCard title="Chairs" requester="Bo" amount={900} onReject={onReject} />);
    await userEvent.click(screen.getByRole("button", { name: "Reject" }));
    expect(screen.getByRole("button", { name: "Confirm reject" })).toBeDisabled();
    await userEvent.type(screen.getByLabelText("Reason for rejecting"), "Over budget");
    await userEvent.click(screen.getByRole("button", { name: "Confirm reject" }));
    expect(onReject).toHaveBeenCalledWith("Over budget");
    expect(screen.getByRole("status")).toHaveTextContent("Rejected");
  });
});

describe("ApprovalChainStepper", () => {
  it("marks the current step and writes states", () => {
    render(<ApprovalChainStepper steps={[{ id: "1", approver: "Ana", state: "done" }, { id: "2", approver: "Bo", role: "Finance", state: "current" }, { id: "3", approver: "Cy", state: "waiting" }]} />);
    const items = screen.getAllByRole("listitem");
    expect(items[1]).toHaveAttribute("aria-current", "step");
    expect(items[1]).toHaveTextContent("Awaiting decision");
    expect(items[0]).toHaveTextContent("Approved");
  });
});

describe("VendorScorecard", () => {
  it("averages and rates metrics in words", () => {
    render(<VendorScorecard vendor="Acme" metrics={[{ id: "a", label: "On time", value: 90 }, { id: "b", label: "Quality", value: 50 }]} />);
    expect(screen.getByText("70")).toBeInTheDocument();
    expect(screen.getByText("90, Good")).toBeInTheDocument();
    expect(screen.getByText("50, Concern")).toBeInTheDocument();
  });
});

describe("QuoteComparisonRow", () => {
  it("shows gap and selects", async () => {
    const onSelect = vi.fn();
    render(<QuoteComparisonRow vendor="Acme" price={1200} lowest={1000} onSelect={onSelect} />);
    expect(screen.getByText("$200.00 above lowest")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Select quote from Acme" }));
    expect(onSelect).toHaveBeenCalled();
  });
});

describe("PoLineItemRow", () => {
  it("edits, totals and validates", async () => {
    const onChange = vi.fn();
    render(<PoLineItemRow line={{ id: "1", description: "Cable", quantity: 2, unitPrice: 10 }} onChange={onChange} />);
    expect(screen.getByLabelText("Line total")).toHaveTextContent("$20.00");
    const q = screen.getByLabelText("Quantity");
    await userEvent.clear(q); await userEvent.type(q, "5");
    expect(screen.getByLabelText("Line total")).toHaveTextContent("$50.00");
    await userEvent.clear(q); await userEvent.type(q, "0");
    expect(screen.getByRole("alert")).toHaveTextContent("at least 1");
    expect(screen.getByLabelText("Line total")).toHaveTextContent("$0.00");
  });
  it("removes", async () => {
    const onRemove = vi.fn();
    render(<PoLineItemRow line={{ id: "9", description: "Cable", quantity: 1, unitPrice: 1 }} onRemove={onRemove} />);
    await userEvent.click(screen.getByRole("button", { name: "Remove line Cable" }));
    expect(onRemove).toHaveBeenCalledWith("9");
  });
});

describe("BudgetRemainingBar", () => {
  it("shows left and over", () => {
    const { rerender } = render(<BudgetRemainingBar budget={1000} spent={400} committed={100} />);
    expect(screen.getByText("$500 left")).toBeInTheDocument();
    rerender(<BudgetRemainingBar budget={1000} spent={900} committed={300} />);
    expect(screen.getByText("$200 over budget")).toBeInTheDocument();
  });
});

describe("ContractRenewalRow", () => {
  it("words urgency and renews", async () => {
    const onRenew = vi.fn();
    render(<ContractRenewalRow vendor="Acme" contract="Support" daysLeft={12} onRenew={onRenew} />);
    expect(screen.getByRole("status")).toHaveTextContent("Due in 12 days");
    await userEvent.click(screen.getByRole("button", { name: "Renew Support" }));
    expect(onRenew).toHaveBeenCalled();
    expect(screen.getByRole("status")).toHaveTextContent("Renewal started");
  });
});

describe("DeliveryReceiptChecklist", () => {
  it("names shortfalls and confirms", async () => {
    const onConfirm = vi.fn();
    render(<DeliveryReceiptChecklist items={[{ id: "a", name: "Bolts", ordered: 10 }]} onConfirm={onConfirm} />);
    const i = screen.getByLabelText(/Bolts/);
    await userEvent.clear(i); await userEvent.type(i, "7");
    expect(screen.getByText(/Short by 3/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Confirm receipt" }));
    expect(onConfirm).toHaveBeenCalledWith({ a: 7 });
    expect(screen.getByRole("status")).toHaveTextContent("1 difference");
  });
});

describe("SpendCategoryTile", () => {
  it("writes the change and selects", async () => {
    const onSelect = vi.fn();
    render(<SpendCategoryTile category="IT" amount={12000} share={40} change={8} onSelect={onSelect} />);
    expect(screen.getByText(/up 8 percent/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button"));
    expect(onSelect).toHaveBeenCalled();
  });
});

describe("SupplierOnboardingStep", () => {
  it("submits into review", async () => {
    const onSubmit = vi.fn();
    render(<SupplierOnboardingStep title="Tax form" onSubmit={onSubmit} />);
    await userEvent.click(screen.getByRole("button", { name: "Submit Tax form" }));
    expect(onSubmit).toHaveBeenCalled();
    expect(screen.getByRole("status")).toHaveTextContent("Submitted, in review");
  });
  it("shows the block reason", () => {
    render(<SupplierOnboardingStep title="Insurance" state="blocked" blockedReason="Certificate expired" />);
    expect(screen.getByText("Certificate expired")).toBeInTheDocument();
  });
});

describe("InvoiceMatchRow", () => {
  it("matches and flags differences", () => {
    const { rerender } = render(<InvoiceMatchRow invoice="INV-1" vendor="Acme" invoiceAmount={100} poAmount={100} receiptAmount={100} />);
    expect(screen.getByRole("status")).toHaveTextContent("Matched");
    rerender(<InvoiceMatchRow invoice="INV-1" vendor="Acme" invoiceAmount={100} poAmount={100} receiptAmount={90} />);
    expect(screen.getByRole("status")).toHaveTextContent("Mismatch");
    expect(screen.getByText("Receipt differs by $10.00.")).toBeInTheDocument();
  });
});

describe("ApprovalDelegationCard", () => {
  it("validates, saves and revokes", async () => {
    const onSave = vi.fn(), onRevoke = vi.fn();
    render(<ApprovalDelegationCard delegates={["Ana", "Bo"]} onSave={onSave} onRevoke={onRevoke} />);
    expect(screen.getByRole("button", { name: "Delegate approvals" })).toBeDisabled();
    await userEvent.selectOptions(screen.getByLabelText("Delegate"), "Bo");
    await userEvent.type(screen.getByLabelText("From"), "2026-12-10");
    await userEvent.type(screen.getByLabelText("To"), "2026-12-01");
    expect(screen.getByRole("alert")).toHaveTextContent("before the start");
    expect(screen.getByRole("button", { name: "Delegate approvals" })).toBeDisabled();
    await userEvent.clear(screen.getByLabelText("To")); await userEvent.type(screen.getByLabelText("To"), "2026-12-15");
    await userEvent.click(screen.getByRole("button", { name: "Delegate approvals" }));
    expect(onSave).toHaveBeenCalledWith({ delegate: "Bo", from: "2026-12-10", to: "2026-12-15", limit: undefined });
    await userEvent.click(screen.getByRole("button", { name: "End delegation" }));
    expect(onRevoke).toHaveBeenCalled();
  });
});
