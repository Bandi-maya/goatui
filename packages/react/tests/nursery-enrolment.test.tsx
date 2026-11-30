import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { SessionPatternFeeRow } from "../src/components/session-pattern-fee-row";
import { FundedHoursRow } from "../src/components/funded-hours-row";
import { SettlingInVisitRow } from "../src/components/settling-in-visit-row";
import { DailyReportRow } from "../src/components/daily-report-row";
import { MealsAndSnacksPlanRow } from "../src/components/meals-and-snacks-plan-row";
import { SiblingDiscountRow } from "../src/components/sibling-discount-row";
import { WaitingListPlaceOfferRow } from "../src/components/waiting-list-place-offer-row";
import { TermDatesClosureRow } from "../src/components/term-dates-closure-row";
import { AgeGroupPlacementRow } from "../src/components/age-group-placement-row";
import { StartDateConfirmationRow } from "../src/components/start-date-confirmation-row";
import { PhotoConsentPreferenceRow } from "../src/components/photo-consent-preference-row";
import { HandbookAcknowledgementRow } from "../src/components/handbook-acknowledgement-row";

describe("nursery enrolment", () => {
  it("pattern select", () => {
    const fn = vi.fn();
    render(<SessionPatternFeeRow onSelectedChange={fn} />);
    fireEvent.click(screen.getByRole("button"));
    expect(fn).toHaveBeenCalledWith(true);
  });
  it("funded hours left or over", () => {
    const { rerender } = render(<FundedHoursRow />);
    expect(screen.getByText("3 h left")).toBeTruthy();
    rerender(<FundedHoursRow used={18} />);
    expect(screen.getByText("3 h over")).toBeTruthy();
  });
  it("settling in state", () => {
    const { rerender } = render(<SettlingInVisitRow />);
    expect(screen.getByText("Booked")).toBeTruthy();
    rerender(<SettlingInVisitRow completed />);
    expect(screen.getByText("Completed")).toBeTruthy();
  });
  it("daily report sent", () => {
    const { rerender } = render(<DailyReportRow />);
    expect(screen.getByText("Draft")).toBeTruthy();
    rerender(<DailyReportRow sent />);
    expect(screen.getByText("Sent")).toBeTruthy();
  });
  it("meal provided", () => {
    const { rerender } = render(<MealsAndSnacksPlanRow />);
    expect(screen.getByText("Provided")).toBeTruthy();
    rerender(<MealsAndSnacksPlanRow provided={false} />);
    expect(screen.getByText("From home")).toBeTruthy();
  });
  it("sibling discount applied", () => {
    const { rerender } = render(<SiblingDiscountRow />);
    expect(screen.getByText("Applied")).toBeTruthy();
    rerender(<SiblingDiscountRow applied={false} />);
    expect(screen.getByText("Not applied")).toBeTruthy();
  });
  it("offer accept", () => {
    const fn = vi.fn();
    render(<WaitingListPlaceOfferRow onAccept={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Accept" }));
    expect(fn).toHaveBeenCalledOnce();
    expect(screen.getByText("Accepted")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
  });
  it("term closed", () => {
    const { rerender } = render(<TermDatesClosureRow />);
    expect(screen.getByText("Open")).toBeTruthy();
    rerender(<TermDatesClosureRow closed />);
    expect(screen.getByText("Closed")).toBeTruthy();
  });
  it("placement state", () => {
    const { rerender } = render(<AgeGroupPlacementRow />);
    expect(screen.getByText("Pending")).toBeTruthy();
    rerender(<AgeGroupPlacementRow placed />);
    expect(screen.getByText("Placed")).toBeTruthy();
  });
  it("start date confirm", () => {
    const { rerender } = render(<StartDateConfirmationRow />);
    expect(screen.getByText("To confirm")).toBeTruthy();
    rerender(<StartDateConfirmationRow confirmed />);
    expect(screen.getByText("Confirmed")).toBeTruthy();
  });
  it("photo consent switch", () => {
    const fn = vi.fn();
    render(<PhotoConsentPreferenceRow onConsentChange={fn} />);
    const sw = screen.getByRole("switch");
    expect(sw.getAttribute("aria-checked")).toBe("false");
    fireEvent.click(sw);
    expect(fn).toHaveBeenCalledWith(true);
    expect(sw.getAttribute("aria-checked")).toBe("true");
  });
  it("handbook acknowledge", () => {
    const fn = vi.fn();
    render(<HandbookAcknowledgementRow onAcknowledge={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Acknowledge" }));
    expect(fn).toHaveBeenCalledOnce();
    expect((screen.getByRole("button", { name: "Acknowledged" }) as HTMLButtonElement).disabled).toBe(true);
  });
});
