import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { VetOnDutyRow } from "../src/components/vet-on-duty-row";
import { ConsentToTreatmentStatusRow } from "../src/components/consent-to-treatment-status-row";
import { OwnerWaitingRoomRow } from "../src/components/owner-waiting-room-row";
import { UpdateCallPreferenceRow } from "../src/components/update-call-preference-row";
import { MedicationHandoverRow } from "../src/components/medication-handover-row";
import { FollowUpBookingRow } from "../src/components/follow-up-booking-row";
import { AfterHoursEntranceNoteRow } from "../src/components/after-hours-entrance-note-row";
import { PetCarrierCheckRow } from "../src/components/pet-carrier-check-row";
import { OwnerIdentityCheckRow } from "../src/components/owner-identity-check-row";
import { ReferralTransferStatusRow } from "../src/components/referral-transfer-status-row";
import { InpatientVisitingHoursRow } from "../src/components/inpatient-visiting-hours-row";
import { PaymentMethodOnFileRow } from "../src/components/payment-method-on-file-row";

describe("vet emergency", () => {
  it("vet duty", () => {
    const { rerender } = render(<VetOnDutyRow />);
    expect(screen.getByText("On duty")).toBeTruthy();
    rerender(<VetOnDutyRow onDuty={false} />);
    expect(screen.getByText("Off shift")).toBeTruthy();
  });
  it("consent signed", () => {
    const { rerender } = render(<ConsentToTreatmentStatusRow />);
    expect(screen.getByText("Awaiting")).toBeTruthy();
    rerender(<ConsentToTreatmentStatusRow signed />);
    expect(screen.getByText("Signed")).toBeTruthy();
  });
  it("waiting room states", () => {
    const { rerender } = render(<OwnerWaitingRoomRow />);
    expect(screen.getByText("Waiting")).toBeTruthy();
    rerender(<OwnerWaitingRoomRow state="called" />);
    expect(screen.getByText("Called through")).toBeTruthy();
    rerender(<OwnerWaitingRoomRow state="with-vet" />);
    expect(screen.getByText("With the vet")).toBeTruthy();
  });
  it("update switch", () => {
    const fn = vi.fn();
    render(<UpdateCallPreferenceRow onCallChange={fn} />);
    const sw = screen.getByRole("switch");
    expect(sw.getAttribute("aria-checked")).toBe("true");
    fireEvent.click(sw);
    expect(fn).toHaveBeenCalledWith(false);
    expect(screen.getByText("Text")).toBeTruthy();
  });
  it("medication handover", () => {
    const { rerender } = render(<MedicationHandoverRow />);
    expect(screen.getByText("Pending")).toBeTruthy();
    rerender(<MedicationHandoverRow handedOver />);
    expect(screen.getByText("Handed over")).toBeTruthy();
  });
  it("follow up book", () => {
    const fn = vi.fn();
    render(<FollowUpBookingRow onBookedChange={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Book" }));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Booked" })).toBeTruthy();
  });
  it("entrance open", () => {
    const { rerender } = render(<AfterHoursEntranceNoteRow />);
    expect(screen.getByText("Open")).toBeTruthy();
    rerender(<AfterHoursEntranceNoteRow open={false} />);
    expect(screen.getByText("Closed")).toBeTruthy();
  });
  it("carrier noted", () => {
    const { rerender } = render(<PetCarrierCheckRow />);
    expect(screen.getByText("Not noted")).toBeTruthy();
    rerender(<PetCarrierCheckRow noted />);
    expect(screen.getByText("Noted")).toBeTruthy();
  });
  it("identity verified", () => {
    const { rerender } = render(<OwnerIdentityCheckRow />);
    expect(screen.getByText("To verify")).toBeTruthy();
    rerender(<OwnerIdentityCheckRow verified />);
    expect(screen.getByText("Verified")).toBeTruthy();
  });
  it("referral states", () => {
    const { rerender } = render(<ReferralTransferStatusRow />);
    expect(screen.getByText("Requested")).toBeTruthy();
    rerender(<ReferralTransferStatusRow state="none" />);
    expect(screen.getByText("Not needed")).toBeTruthy();
    rerender(<ReferralTransferStatusRow state="accepted" />);
    expect(screen.getByText("Accepted")).toBeTruthy();
  });
  it("visiting open", () => {
    const { rerender } = render(<InpatientVisitingHoursRow />);
    expect(screen.getByText("Not open")).toBeTruthy();
    rerender(<InpatientVisitingHoursRow open />);
    expect(screen.getByText("Visiting open")).toBeTruthy();
  });
  it("payment on file", () => {
    const { rerender } = render(<PaymentMethodOnFileRow />);
    expect(screen.getByText("On file")).toBeTruthy();
    rerender(<PaymentMethodOnFileRow onFile={false} />);
    expect(screen.getByText("Not on file")).toBeTruthy();
  });
});
