import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { LoafStandingOrderRow, LoafDoughProofRow, LoafVanLoadRow, LoafCrateReturnRow, LoafInvoiceCycleRow, LoafAllergenLabelRow, LoafShelfLifeRow, LoafSampleTrayRow, LoafPriceListRow, LoafMissedDropRow, LoafDeliveryRoundRow, LoafCreditNoteRow } from "../src";

describe("loaf rows", () => {
  it("LoafStandingOrderRow says Active or Paused", () => {
    const { rerender } = render(<LoafStandingOrderRow order="40 sourdough" active />);
    expect(screen.getByText("40 sourdough")).toBeInTheDocument();
    expect(screen.getByText("Active")).toBeInTheDocument();
    rerender(<LoafStandingOrderRow order="40 sourdough" active={false} />);
    expect(screen.getByText("Paused")).toBeInTheDocument();
  });
  it("LoafDoughProofRow says the stage", () => {
    const { rerender } = render(<LoafDoughProofRow stage="mixing" />);
    expect(screen.getByText("Mixing")).toBeInTheDocument();
    rerender(<LoafDoughProofRow stage="proofing" />);
    expect(screen.getByText("Proofing")).toBeInTheDocument();
    rerender(<LoafDoughProofRow stage="ready" />);
    expect(screen.getByText("Ready")).toBeInTheDocument();
  });
  it("LoafVanLoadRow says Loaded or Not loaded", () => {
    const { rerender } = render(<LoafVanLoadRow crates={18} loaded />);
    expect(screen.getByText("18 crates")).toBeInTheDocument();
    expect(screen.getByText("Loaded")).toBeInTheDocument();
    rerender(<LoafVanLoadRow crates={1} loaded={false} />);
    expect(screen.getByText("1 crate")).toBeInTheDocument();
    expect(screen.getByText("Not loaded")).toBeInTheDocument();
  });
  it("LoafCrateReturnRow says Complete or number missing", () => {
    const { rerender } = render(<LoafCrateReturnRow expected={18} returned={15} />);
    expect(screen.getByText("15 of 18")).toBeInTheDocument();
    expect(screen.getByText("3 missing")).toBeInTheDocument();
    rerender(<LoafCrateReturnRow expected={18} returned={18} />);
    expect(screen.getByText("Complete")).toBeInTheDocument();
  });
  it("LoafInvoiceCycleRow says the cycle", () => {
    const { rerender } = render(<LoafInvoiceCycleRow cycle="weekly" />);
    expect(screen.getByText("Weekly")).toBeInTheDocument();
    rerender(<LoafInvoiceCycleRow cycle="monthly" />);
    expect(screen.getByText("Monthly")).toBeInTheDocument();
    rerender(<LoafInvoiceCycleRow cycle="perDelivery" />);
    expect(screen.getByText("Per delivery")).toBeInTheDocument();
  });
  it("LoafAllergenLabelRow says Labelled or Not labelled", () => {
    const { rerender } = render(<LoafAllergenLabelRow allergens="Wheat, milk" labelled />);
    expect(screen.getByText("Wheat, milk")).toBeInTheDocument();
    expect(screen.getByText("Labelled")).toBeInTheDocument();
    rerender(<LoafAllergenLabelRow allergens="Wheat" labelled={false} />);
    expect(screen.getByText("Not labelled")).toBeInTheDocument();
  });
  it("LoafShelfLifeRow shows shelf life", () => {
    render(<LoafShelfLifeRow life="2 days" />);
    expect(screen.getByText("2 days")).toBeInTheDocument();
  });
  it("LoafSampleTrayRow says Included or Not included", () => {
    const { rerender } = render(<LoafSampleTrayRow included note="Seasonal" />);
    expect(screen.getByText("Included")).toBeInTheDocument();
    rerender(<LoafSampleTrayRow included={false} />);
    expect(screen.getByText("Not included")).toBeInTheDocument();
  });
  it("LoafPriceListRow lists items", () => {
    render(<LoafPriceListRow items={[{ name: "Sourdough", price: "$3.20" }]} />);
    expect(screen.getByText("Price list · 1")).toBeInTheDocument();
    expect(screen.getByText("$3.20")).toBeInTheDocument();
  });
  it("LoafMissedDropRow says Missed or On time", () => {
    const { rerender } = render(<LoafMissedDropRow missed note="Tue 6 am" />);
    expect(screen.getByText("Missed")).toBeInTheDocument();
    rerender(<LoafMissedDropRow missed={false} />);
    expect(screen.getByText("On time")).toBeInTheDocument();
  });
  it("LoafDeliveryRoundRow says Delivered or Not yet delivered", () => {
    const { rerender } = render(<LoafDeliveryRoundRow round="Round 3" stop="7" delivered />);
    expect(screen.getByText("Round 3, stop 7")).toBeInTheDocument();
    expect(screen.getByText("Delivered")).toBeInTheDocument();
    rerender(<LoafDeliveryRoundRow round="Round 3" stop="8" delivered={false} />);
    expect(screen.getByText("Not yet delivered")).toBeInTheDocument();
  });
  it("LoafCreditNoteRow says Issued or Not issued", () => {
    const { rerender } = render(<LoafCreditNoteRow reference="CN-0214" issued />);
    expect(screen.getByText("CN-0214")).toBeInTheDocument();
    expect(screen.getByText("Issued")).toBeInTheDocument();
    rerender(<LoafCreditNoteRow reference="CN-0215" issued={false} />);
    expect(screen.getByText("Not issued")).toBeInTheDocument();
  });
});
