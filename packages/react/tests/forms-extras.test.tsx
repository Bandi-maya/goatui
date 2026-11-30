import React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { DateRangeFilterBar } from "../src/components/date-range-filter-bar";
import { TagFilterDropdown } from "../src/components/tag-filter-dropdown";
import { MultiStepFormHeader } from "../src/components/multi-step-form-header";
import { AddressBlock } from "../src/components/address-block";
import { SignaturePad } from "../src/components/signature-pad";
import { RatingForm } from "../src/components/rating-form";
import { FileAttachRow } from "../src/components/file-attach-row";
import { FormSectionCard } from "../src/components/form-section-card";
import { TimeSlotPicker } from "../src/components/time-slot-picker";
import { CouponCodeRow } from "../src/components/coupon-code-row";
import { TermsConsentRow } from "../src/components/terms-consent-row";
import { FormValidationSummary } from "../src/components/form-validation-summary";

describe("forms extras set", () => {
  it("DateRangeFilterBar applies a preset and clears", () => {
    const onChange = vi.fn();
    render(<DateRangeFilterBar onChange={onChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Today" }));
    expect(onChange).toHaveBeenCalled();
    fireEvent.click(screen.getByLabelText("Clear date range"));
    expect(onChange).toHaveBeenLastCalledWith({ from: "", to: "" });
  });
  it("TagFilterDropdown opens, selects and counts", () => {
    render(<TagFilterDropdown />);
    fireEvent.click(screen.getByRole("button", { name: /Filter by tag/ }));
    fireEvent.click(screen.getByRole("option", { name: /Forms/ }));
    expect(screen.getByRole("button", { name: /Filter by tag/ }).textContent).toContain("1");
  });
  it("MultiStepFormHeader shows step position and progressbar", () => {
    render(<MultiStepFormHeader title="Signup" current={1} />);
    expect(screen.getByText("Signup")).toBeTruthy();
    expect(screen.getByText("Step 2 of 4: Profile")).toBeTruthy();
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("2");
  });
  it("AddressBlock renders labelled fields in a fieldset", () => {
    render(<AddressBlock />);
    expect(screen.getByText("Delivery address")).toBeTruthy();
    expect(screen.getByLabelText("Full name")).toBeTruthy();
    expect(screen.getByLabelText("PIN code")).toBeTruthy();
  });
  it("SignaturePad renders pad with clear and undo controls", () => {
    render(<SignaturePad />);
    expect(screen.getByText("Signature")).toBeTruthy();
    expect(screen.getByText("Sign inside the box")).toBeTruthy();
    expect(screen.getByLabelText("Clear signature")).toBeTruthy();
  });
  it("RatingForm rates, submits and shows thanks", () => {
    const onSubmit = vi.fn();
    render(<RatingForm onSubmit={onSubmit} />);
    fireEvent.click(screen.getByRole("radio", { name: "4 stars" }));
    fireEvent.click(screen.getByRole("button", { name: "Send feedback" }));
    expect(onSubmit).toHaveBeenCalledWith(4, "");
    expect(screen.getByText("Thanks for the feedback")).toBeTruthy();
  });
  it("FileAttachRow adds and removes files", () => {
    render(<FileAttachRow />);
    const input = document.querySelector('input[type="file"]') as HTMLInputElement;
    const file = new File(["hello"], "note.txt", { type: "text/plain" });
    fireEvent.change(input, { target: { files: [file] } });
    expect(screen.getByText("note.txt")).toBeTruthy();
    fireEvent.click(screen.getByLabelText("Remove note.txt"));
    expect(screen.queryByText("note.txt")).toBeNull();
  });
  it("FormSectionCard renders header, children and footer", () => {
    render(
      <FormSectionCard title="Payment" description="How you pay" footer={<button>Save</button>}>
        <p>Body content</p>
      </FormSectionCard>
    );
    expect(screen.getByText("Payment")).toBeTruthy();
    expect(screen.getByText("Body content")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Save" })).toBeTruthy();
  });
  it("TimeSlotPicker picks a day and a time", () => {
    const onSelect = vi.fn();
    render(<TimeSlotPicker onSelect={onSelect} />);
    fireEvent.click(screen.getByRole("radio", { name: "10:30" }));
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ time: "10:30" }));
    expect(screen.getByText(/Selected:/)).toBeTruthy();
  });
  it("CouponCodeRow applies and rejects codes", () => {
    render(<CouponCodeRow />);
    const input = screen.getByPlaceholderText("GOAT10");
    fireEvent.change(input, { target: { value: "NOPE" } });
    fireEvent.click(screen.getByRole("button", { name: "Apply" }));
    expect(screen.getByText("That code is not valid")).toBeTruthy();
    fireEvent.change(input, { target: { value: "GOAT10" } });
    fireEvent.click(screen.getByRole("button", { name: "Apply" }));
    expect(screen.getByText(/applied/)).toBeTruthy();
  });
  it("TermsConsentRow toggles and shows error", () => {
    render(<TermsConsentRow error="Required" />);
    const box = screen.getByRole("checkbox");
    expect(box.getAttribute("aria-checked")).toBe("false");
    fireEvent.click(box);
    expect(box.getAttribute("aria-checked")).toBe("true");
    expect(screen.getByRole("alert").textContent).toContain("Required");
  });
  it("FormValidationSummary lists errors or renders nothing", () => {
    const { container, rerender } = render(<FormValidationSummary errors={[]} />);
    expect(container.firstChild).toBeNull();
    rerender(<FormValidationSummary errors={[{ id: "f1", label: "Email", message: "Required" }]} />);
    expect(screen.getByRole("alert")).toBeTruthy();
    expect(screen.getByText(/Email: Required/)).toBeTruthy();
  });
});
