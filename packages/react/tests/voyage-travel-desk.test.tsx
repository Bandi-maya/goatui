import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { VoyageBrochureGivenRow } from "../src/components/voyage-brochure-given-row";
import { VoyageCruiseCabinRow } from "../src/components/voyage-cruise-cabin-row";
import { VoyageExcursionBookedRow } from "../src/components/voyage-excursion-booked-row";
import { VoyageCurrencyOrderedRow } from "../src/components/voyage-currency-ordered-row";
import { VoyageTourGuideRow } from "../src/components/voyage-tour-guide-row";
import { VoyageResortBoardRow } from "../src/components/voyage-resort-board-row";
import { VoyageAtolCertificateRow } from "../src/components/voyage-atol-certificate-row";
import { VoyageHolidayQuoteRow } from "../src/components/voyage-holiday-quote-row";
import { VoyageRoomUpgradeRow } from "../src/components/voyage-room-upgrade-row";
import { VoyageLateDealRow } from "../src/components/voyage-late-deal-row";
import { VoyageEmergencyNumberRow } from "../src/components/voyage-emergency-number-row";
import { VoyageSpecialOccasionRow } from "../src/components/voyage-special-occasion-row";

describe("vet clinic visit", () => {
  it("VoyageBrochureGivenRow", () => {
    const { rerender } = render(<VoyageBrochureGivenRow />);
    expect(screen.getByText("Not given")).toBeTruthy();
    rerender(<VoyageBrochureGivenRow given />);
    expect(screen.getByText("Given")).toBeTruthy();
  });
  it("VoyageCruiseCabinRow", () => {
    const { rerender } = render(<VoyageCruiseCabinRow />);
    expect(screen.getByText("Not confirmed")).toBeTruthy();
    rerender(<VoyageCruiseCabinRow confirmed />);
    expect(screen.getByText("Confirmed")).toBeTruthy();
  });
  it("VoyageExcursionBookedRow", () => {
    const { rerender } = render(<VoyageExcursionBookedRow />);
    expect(screen.getByText("Not booked")).toBeTruthy();
    rerender(<VoyageExcursionBookedRow booked />);
    expect(screen.getByText("Booked")).toBeTruthy();
  });
  it("VoyageCurrencyOrderedRow", () => {
    const { rerender } = render(<VoyageCurrencyOrderedRow />);
    expect(screen.getByText("Not ordered")).toBeTruthy();
    rerender(<VoyageCurrencyOrderedRow ordered />);
    expect(screen.getByText("Ordered")).toBeTruthy();
  });
  it("VoyageTourGuideRow", () => {
    const { rerender } = render(<VoyageTourGuideRow />);
    expect(screen.getByText("Not assigned")).toBeTruthy();
    rerender(<VoyageTourGuideRow assigned />);
    expect(screen.getByText("Assigned")).toBeTruthy();
  });
  it("VoyageResortBoardRow", () => {
    const { rerender } = render(<VoyageResortBoardRow />);
    expect(screen.getByText("Not included")).toBeTruthy();
    rerender(<VoyageResortBoardRow included />);
    expect(screen.getByText("Included")).toBeTruthy();
  });
  it("VoyageAtolCertificateRow", () => {
    const { rerender } = render(<VoyageAtolCertificateRow />);
    expect(screen.getByText("Not issued")).toBeTruthy();
    rerender(<VoyageAtolCertificateRow issued />);
    expect(screen.getByText("Issued")).toBeTruthy();
  });
  it("VoyageHolidayQuoteRow", () => {
    const { rerender } = render(<VoyageHolidayQuoteRow />);
    expect(screen.getByText("Expired")).toBeTruthy();
    rerender(<VoyageHolidayQuoteRow valid />);
    expect(screen.getByText("Valid")).toBeTruthy();
  });
  it("VoyageRoomUpgradeRow", () => {
    const { rerender } = render(<VoyageRoomUpgradeRow />);
    expect(screen.getByText("Not granted")).toBeTruthy();
    rerender(<VoyageRoomUpgradeRow granted />);
    expect(screen.getByText("Granted")).toBeTruthy();
  });
  it("VoyageLateDealRow", () => {
    const { rerender } = render(<VoyageLateDealRow />);
    expect(screen.getByText("Sold out")).toBeTruthy();
    rerender(<VoyageLateDealRow available />);
    expect(screen.getByText("Available")).toBeTruthy();
  });
  it("VoyageEmergencyNumberRow", () => {
    const { rerender } = render(<VoyageEmergencyNumberRow />);
    expect(screen.getByText("Not given")).toBeTruthy();
    rerender(<VoyageEmergencyNumberRow given />);
    expect(screen.getByText("Given")).toBeTruthy();
  });
  it("VoyageSpecialOccasionRow", () => {
    const { rerender } = render(<VoyageSpecialOccasionRow />);
    expect(screen.getByText("Not noted")).toBeTruthy();
    rerender(<VoyageSpecialOccasionRow noted />);
    expect(screen.getByText("Noted")).toBeTruthy();
  });
});
