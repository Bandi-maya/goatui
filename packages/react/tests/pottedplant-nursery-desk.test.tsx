import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { PottedplantSpeciesNameConfirmedRow } from "../src/components/pottedplant-species-name-confirmed-row";
import { PottedplantPotSizeNotedRow } from "../src/components/pottedplant-pot-size-noted-row";
import { PottedplantLightNeedsTagAttachedRow } from "../src/components/pottedplant-light-needs-tag-attached-row";
import { PottedplantLeavesSleevedRow } from "../src/components/pottedplant-leaves-sleeved-row";
import { PottedplantSaucerIncludedRow } from "../src/components/pottedplant-saucer-included-row";
import { PottedplantCareCardGivenRow } from "../src/components/pottedplant-care-card-given-row";
import { PottedplantTransportBoxPackedRow } from "../src/components/pottedplant-transport-box-packed-row";
import { PottedplantStockCountedRow } from "../src/components/pottedplant-stock-counted-row";
import { PottedplantPriceTicketPlacedRow } from "../src/components/pottedplant-price-ticket-placed-row";
import { PottedplantPlantReservedRow } from "../src/components/pottedplant-plant-reserved-row";
import { PottedplantGuaranteeCardStampedRow } from "../src/components/pottedplant-guarantee-card-stamped-row";
import { PottedplantDeliverySlotBookedRow } from "../src/components/pottedplant-delivery-slot-booked-row";

describe("garden centre plant nursery counter desk", () => {
  it("PottedplantSpeciesNameConfirmedRow", () => {
    const { rerender } = render(<PottedplantSpeciesNameConfirmedRow />);
    expect(screen.getByText("Not confirmed")).toBeTruthy();
    rerender(<PottedplantSpeciesNameConfirmedRow confirmed />);
    expect(screen.getByText("Confirmed")).toBeTruthy();
  });
  it("PottedplantPotSizeNotedRow", () => {
    const { rerender } = render(<PottedplantPotSizeNotedRow />);
    expect(screen.getByText("Not noted")).toBeTruthy();
    rerender(<PottedplantPotSizeNotedRow noted />);
    expect(screen.getByText("Noted")).toBeTruthy();
  });
  it("PottedplantLightNeedsTagAttachedRow", () => {
    const { rerender } = render(<PottedplantLightNeedsTagAttachedRow />);
    expect(screen.getByText("Not tagged")).toBeTruthy();
    rerender(<PottedplantLightNeedsTagAttachedRow tagged />);
    expect(screen.getByText("Tagged")).toBeTruthy();
  });
  it("PottedplantLeavesSleevedRow", () => {
    const { rerender } = render(<PottedplantLeavesSleevedRow />);
    expect(screen.getByText("Not sleeved")).toBeTruthy();
    rerender(<PottedplantLeavesSleevedRow sleeved />);
    expect(screen.getByText("Sleeved")).toBeTruthy();
  });
  it("PottedplantSaucerIncludedRow", () => {
    const { rerender } = render(<PottedplantSaucerIncludedRow />);
    expect(screen.getByText("Not included")).toBeTruthy();
    rerender(<PottedplantSaucerIncludedRow included />);
    expect(screen.getByText("Included")).toBeTruthy();
  });
  it("PottedplantCareCardGivenRow", () => {
    const { rerender } = render(<PottedplantCareCardGivenRow />);
    expect(screen.getByText("Not given")).toBeTruthy();
    rerender(<PottedplantCareCardGivenRow given />);
    expect(screen.getByText("Given")).toBeTruthy();
  });
  it("PottedplantTransportBoxPackedRow", () => {
    const { rerender } = render(<PottedplantTransportBoxPackedRow />);
    expect(screen.getByText("Not packed")).toBeTruthy();
    rerender(<PottedplantTransportBoxPackedRow packed />);
    expect(screen.getByText("Packed")).toBeTruthy();
  });
  it("PottedplantStockCountedRow", () => {
    const { rerender } = render(<PottedplantStockCountedRow />);
    expect(screen.getByText("Not counted")).toBeTruthy();
    rerender(<PottedplantStockCountedRow counted />);
    expect(screen.getByText("Counted")).toBeTruthy();
  });
  it("PottedplantPriceTicketPlacedRow", () => {
    const { rerender } = render(<PottedplantPriceTicketPlacedRow />);
    expect(screen.getByText("Not placed")).toBeTruthy();
    rerender(<PottedplantPriceTicketPlacedRow placed />);
    expect(screen.getByText("Placed")).toBeTruthy();
  });
  it("PottedplantPlantReservedRow", () => {
    const { rerender } = render(<PottedplantPlantReservedRow />);
    expect(screen.getByText("Not reserved")).toBeTruthy();
    rerender(<PottedplantPlantReservedRow reserved />);
    expect(screen.getByText("Reserved")).toBeTruthy();
  });
  it("PottedplantGuaranteeCardStampedRow", () => {
    const { rerender } = render(<PottedplantGuaranteeCardStampedRow />);
    expect(screen.getByText("Not stamped")).toBeTruthy();
    rerender(<PottedplantGuaranteeCardStampedRow stamped />);
    expect(screen.getByText("Stamped")).toBeTruthy();
  });
  it("PottedplantDeliverySlotBookedRow", () => {
    const { rerender } = render(<PottedplantDeliverySlotBookedRow />);
    expect(screen.getByText("Not booked")).toBeTruthy();
    rerender(<PottedplantDeliverySlotBookedRow booked />);
    expect(screen.getByText("Booked")).toBeTruthy();
  });
});
