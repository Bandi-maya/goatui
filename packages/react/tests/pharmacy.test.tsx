import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { RefillDueRow } from "../src/components/refill-due-row";
import { DoseReminderRow } from "../src/components/dose-reminder-row";
import { PillsRemainingTile } from "../src/components/pills-remaining-tile";
import { PickupReadyRow } from "../src/components/pickup-ready-row";
import { MissedDoseNoteRow } from "../src/components/missed-dose-note-row";
import { MedicineDayStrip } from "../src/components/medicine-day-strip";
import { RenewalRequestRow } from "../src/components/renewal-request-row";
import { InteractionNoticeRow } from "../src/components/interaction-notice-row";
import { SubstituteOfferRow } from "../src/components/substitute-offer-row";
import { MedicineExpiryChip } from "../src/components/medicine-expiry-chip";
import { MedicineDeliveryRow } from "../src/components/medicine-delivery-row";
import { InsuranceCopayTile } from "../src/components/insurance-copay-tile";

describe("pharmacy family", () => {
  it("RefillDueRow words overdue, today and future, and hides the button with no refills", () => {
    const onRequest = vi.fn();
    const { rerender } = render(<RefillDueRow medicine="Metformin" daysUntil={-2} refillsLeft={2} onRequest={onRequest} />);
    expect(screen.getByText("Overdue by 2 days")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Request refill" }));
    expect(onRequest).toHaveBeenCalledTimes(1);
    rerender(<RefillDueRow medicine="Metformin" daysUntil={0} refillsLeft={1} />);
    expect(screen.getByText("Due today")).toBeTruthy();
    rerender(<RefillDueRow medicine="Metformin" daysUntil={1} refillsLeft={0} />);
    expect(screen.getByText("Due in 1 day")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.getByText("No refills left, ask your doctor")).toBeTruthy();
  });
  it("DoseReminderRow words the clock state and toggles uncontrolled and controlled", () => {
    const onTakenChange = vi.fn();
    const { rerender } = render(<DoseReminderRow medicine="Metformin" time="8:00 am" how="With breakfast" minutesUntil={-20} onTakenChange={onTakenChange} />);
    expect(screen.getByText("Late by 20 min")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Mark as taken" }));
    expect(screen.getByText("Taken")).toBeTruthy();
    expect(onTakenChange).toHaveBeenCalledWith(true);
    fireEvent.click(screen.getByRole("button", { name: "Taken, undo" }));
    expect(screen.getByText("Late by 20 min")).toBeTruthy();
    rerender(<DoseReminderRow medicine="Metformin" time="8:00 am" how="x" minutesUntil={0} taken={false} />);
    expect(screen.getByText("Due now")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Mark as taken" }));
    expect(screen.getByText("Due now")).toBeTruthy();
    rerender(<DoseReminderRow medicine="Metformin" time="8:00 am" how="x" minutesUntil={45} />);
    expect(screen.getByText("In 45 min")).toBeTruthy();
  });
  it("PillsRemainingTile counts days and flags a refill at seven days or fewer", () => {
    const { rerender } = render(<PillsRemainingTile medicine="A" remaining={46} perDay={2} full={60} />);
    expect(screen.getByText("At 2 a day, about 23 days left")).toBeTruthy();
    expect(screen.queryByText("Refill soon")).toBeNull();
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("46");
    rerender(<PillsRemainingTile medicine="A" remaining={7} perDay={1} full={30} />);
    expect(screen.getByText("Refill soon")).toBeTruthy();
    rerender(<PillsRemainingTile medicine="A" remaining={1} perDay={1} full={30} />);
    expect(screen.getByText("pill left")).toBeTruthy();
  });
  it("PickupReadyRow shows the code only while ready and fires collected", () => {
    const onCollected = vi.fn();
    const { rerender } = render(<PickupReadyRow medicine="A" store="S" state="ready" code="RX-1" heldUntil="Fri" onCollected={onCollected} />);
    expect(screen.getByText("Ready to collect")).toBeTruthy();
    expect(screen.getByText("RX-1")).toBeTruthy();
    expect(screen.getByText("Held until Fri")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Mark as collected" }));
    expect(onCollected).toHaveBeenCalledTimes(1);
    rerender(<PickupReadyRow medicine="A" store="S" state="preparing" code="RX-1" />);
    expect(screen.getByText("Being prepared")).toBeTruthy();
    expect(screen.queryByText("RX-1")).toBeNull();
    rerender(<PickupReadyRow medicine="A" store="S" state="collected" code="RX-1" />);
    expect(screen.getByText("Collected")).toBeTruthy();
  });
  it("MissedDoseNoteRow gives no advice of its own and acknowledges", () => {
    const fn = vi.fn();
    render(<MissedDoseNoteRow medicine="A" missedAt="8:00 am today" onAcknowledgedChange={fn} />);
    expect(screen.getByText("Missed at 8:00 am today")).toBeTruthy();
    expect(screen.getByText(/Ask your pharmacist/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Got it" }));
    expect(screen.getByText("Noted")).toBeTruthy();
    expect(fn).toHaveBeenCalledWith(true);
  });
  it("MedicineDayStrip counts taken and missed doses and skips future days", () => {
    render(<MedicineDayStrip days={[{ label: "Mon", doses: 3, taken: 3 }, { label: "Tue", doses: 3, taken: 2 }, { label: "Wed", doses: 3, taken: 0, future: true }]} />);
    expect(screen.getByText("5 of 6 doses taken, 1 missed")).toBeTruthy();
    expect(screen.getByLabelText("Tue: 2 of 3 doses, 1 missed")).toBeTruthy();
    expect(screen.getByLabelText("Wed: 0 of 3 doses, not yet")).toBeTruthy();
  });
  it("RenewalRequestRow words each state and asks only when not sent", () => {
    const onRequest = vi.fn();
    const { rerender } = render(<RenewalRequestRow medicine="A" doctor="Dr Cole" state="not-sent" onRequest={onRequest} />);
    fireEvent.click(screen.getByRole("button", { name: "Ask doctor to renew" }));
    expect(onRequest).toHaveBeenCalledTimes(1);
    rerender(<RenewalRequestRow medicine="A" doctor="Dr Cole" state="sent" sentOn="Mon 2 Dec" />);
    expect(screen.getByText("Sent on Mon 2 Dec, waiting for a reply")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
    rerender(<RenewalRequestRow medicine="A" doctor="Dr Cole" state="approved" />);
    expect(screen.getByText("Approved")).toBeTruthy();
    rerender(<RenewalRequestRow medicine="A" doctor="Dr Cole" state="declined" />);
    expect(screen.getByText("Declined, please call the clinic")).toBeTruthy();
  });
  it("InteractionNoticeRow levels the notice, points to the pharmacist and toggles", () => {
    const { rerender } = render(<InteractionNoticeRow medicines={["A", "B"]} summary="Check it." worthChecking />);
    expect(screen.getByText("Worth checking")).toBeTruthy();
    expect(screen.getByText("Ask your pharmacist before changing how you take either one.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Understood" }));
    expect(screen.getByRole("button", { name: "Understood, undo" }).getAttribute("aria-pressed")).toBe("true");
    rerender(<InteractionNoticeRow medicines={["A", "B"]} summary="Fine." worthChecking={false} understood={false} />);
    expect(screen.getByText("Good to know")).toBeTruthy();
  });
  it("SubstituteOfferRow shows the saving and writes the decision", () => {
    const fn = vi.fn();
    const { rerender } = render(<SubstituteOfferRow brand="B" generic="G" brandPrice={42} genericPrice={11} onDecisionChange={fn} />);
    expect(screen.getByText("You would save $31")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Switch to generic" }));
    expect(screen.getByText("Switched to generic")).toBeTruthy();
    expect(fn).toHaveBeenCalledWith("accepted");
    expect(screen.queryByRole("button")).toBeNull();
    rerender(<SubstituteOfferRow brand="B" generic="G" brandPrice={5} genericPrice={8} decision="declined" />);
    expect(screen.getByText("Costs $3 more")).toBeTruthy();
    expect(screen.getByText("Keeping the brand")).toBeTruthy();
  });
  it("MedicineExpiryChip words expired, today, soon and far", () => {
    const { rerender } = render(<MedicineExpiryChip daysLeft={-3} />);
    expect(screen.getByText("Expired 3 days ago")).toBeTruthy();
    rerender(<MedicineExpiryChip daysLeft={0} />);
    expect(screen.getByText("Expires today")).toBeTruthy();
    rerender(<MedicineExpiryChip daysLeft={12} />);
    expect(screen.getByText("Expires in 12 days")).toBeTruthy();
    rerender(<MedicineExpiryChip daysLeft={240} />);
    expect(screen.getByText("Expires in 8 months")).toBeTruthy();
  });
  it("MedicineDeliveryRow marks the current step and the signature note", () => {
    const { rerender, container } = render(<MedicineDeliveryRow order="2 medicines" step={1} window="Today 2:00 pm to 4:00 pm" signature />);
    expect(screen.getByRole("status").textContent).toBe("Out for delivery");
    expect(container.querySelector('[aria-current="step"]')?.textContent).toContain("Out for delivery");
    expect(screen.getByText("Signature needed, someone must be home")).toBeTruthy();
    rerender(<MedicineDeliveryRow order="2 medicines" step={2} window="Mon 2 Dec" signature />);
    expect(screen.getByText("Delivered Mon 2 Dec")).toBeTruthy();
    expect(screen.queryByText("Signature needed, someone must be home")).toBeNull();
  });
  it("InsuranceCopayTile splits the price and words the deductible", () => {
    const { rerender } = render(<InsuranceCopayTile medicine="A" price={42} copay={10} />);
    expect(screen.getByLabelText("You pay $10, plan pays $32")).toBeTruthy();
    expect(screen.getByText("Deductible met")).toBeTruthy();
    rerender(<InsuranceCopayTile medicine="A" price={90} copay={35} deductibleLeft={40} currency="EUR " />);
    expect(screen.getByText("EUR 40 left on your deductible")).toBeTruthy();
  });
});
