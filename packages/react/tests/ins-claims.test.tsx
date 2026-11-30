import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { ClaimPhotoGrid } from "../src/components/claim-photo-grid";
import { BeneficiaryRow } from "../src/components/beneficiary-row";
import { ClaimDocumentChecklist } from "../src/components/claim-document-checklist";
import { IncidentReportStep } from "../src/components/incident-report-step";
import { RenewalReminderBanner } from "../src/components/renewal-reminder-banner";
import { InsuranceAgentCard } from "../src/components/insurance-agent-card";
import { BeneficiaryRowWorker } from "../src/components/beneficiary-row-worker";

describe("ClaimPhotoGrid", () => {
  it("passes chosen files up to the limit and removes", () => {
    const onAdd = vi.fn();
    const onRemove = vi.fn();
    render(<ClaimPhotoGrid photos={[{ id: "1", src: "a.png", name: "Front" }]} max={2} onAdd={onAdd} onRemove={onRemove} />);
    const files = [new File(["a"], "a.png", { type: "image/png" }), new File(["b"], "b.png", { type: "image/png" })];
    fireEvent.change(screen.getByTestId("photo-input"), { target: { files } });
    expect(onAdd).toHaveBeenCalledTimes(1);
    expect(onAdd.mock.calls[0][0]).toHaveLength(1);
    fireEvent.click(screen.getByRole("button", { name: "Remove Front" }));
    expect(onRemove).toHaveBeenCalledWith("1");
    expect(screen.getByText("1 of 2")).toBeInTheDocument();
  });
  it("hides add when full", () => {
    render(<ClaimPhotoGrid photos={[{ id: "1", src: "a.png", name: "Front" }]} max={1} />);
    expect(screen.queryByRole("button", { name: "Add photo" })).toBeNull();
  });
});


describe("ClaimDocumentChecklist", () => {
  it("names missing required documents", () => {
    const onValueChange = vi.fn();
    render(<ClaimDocumentChecklist documents={[{ id: "a", label: "Police report", required: true }, { id: "b", label: "Receipts" }]} onValueChange={onValueChange} />);
    expect(screen.getByRole("status")).toHaveTextContent("Still needed: Police report");
    fireEvent.click(screen.getByRole("checkbox", { name: /Police report/ }));
    expect(onValueChange).toHaveBeenCalledWith(["a"]);
    expect(screen.getByRole("status")).toHaveTextContent("All required documents provided");
    expect(screen.getByRole("meter", { name: "Documents provided" })).toHaveAttribute("aria-valuenow", "1");
  });
});

describe("IncidentReportStep", () => {
  it("needs date and description before next", () => {
    const onNext = vi.fn();
    render(<IncidentReportStep onNext={onNext} onBack={() => {}} />);
    const next = screen.getByRole("button", { name: "Next" });
    expect(next).toBeDisabled();
    fireEvent.change(screen.getByLabelText("Date of incident"), { target: { value: "2026-11-02" } });
    fireEvent.change(screen.getByLabelText("Description"), { target: { value: "Pipe burst" } });
    expect(next).toBeEnabled();
    fireEvent.click(next);
    expect(onNext).toHaveBeenCalledWith({ date: "2026-11-02", location: "", description: "Pipe burst" });
    expect(screen.getByText("Step 1 of 3")).toBeInTheDocument();
  });
});

describe("RenewalReminderBanner", () => {
  it("words the time, alerts when soon and dismisses", () => {
    const onOpenChange = vi.fn();
    render(<RenewalReminderBanner policy="Car policy" daysLeft={5} onOpenChange={onOpenChange} />);
    expect(screen.getByRole("alert")).toHaveTextContent("Car policy renews in 5 days");
    fireEvent.click(screen.getByRole("button", { name: "Dismiss reminder" }));
    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(screen.queryByRole("alert")).toBeNull();
  });
  it("is a status when far off", () => {
    render(<RenewalReminderBanner policy="Home" daysLeft={30} />);
    expect(screen.getByRole("status")).toBeInTheDocument();
  });
});

describe("InsuranceAgentCard", () => {
  it("builds tel and mailto links", () => {
    render(<InsuranceAgentCard name="Priya Nair" phone="+1 (555) 010-2200" email="priya@example.com" />);
    expect(screen.getByRole("link", { name: "Call" })).toHaveAttribute("href", "tel:+15550102200");
    expect(screen.getByRole("link", { name: "Email" })).toHaveAttribute("href", "mailto:priya@example.com");
  });
});

describe("restored tests (recovered from worker patches)", () => {
  const BeneficiaryRow = BeneficiaryRowWorker;
  it("clamps the share", () => {
    const onShareChange = vi.fn();
    render(<BeneficiaryRow name="Sam" relationship="Spouse" defaultShare={50} onShareChange={onShareChange} />);
    fireEvent.change(screen.getByLabelText("Sam share percent"), { target: { value: "140" } });
    expect(onShareChange).toHaveBeenCalledWith(100);
  });
});
