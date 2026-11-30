import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ScooplineTakeawaySealedRow } from "../src/components/scoopline-takeaway-sealed-row";
import { ScooplineNutFreeScoopRow } from "../src/components/scoopline-nut-free-scoop-row";
import { ScooplineScoopRinsedRow } from "../src/components/scoopline-scoop-rinsed-row";
import { ScooplineTicketCalledRow } from "../src/components/scoopline-ticket-called-row";
import { ScooplineFloatCountedRow } from "../src/components/scoopline-float-counted-row";
import { ScooplineCaseWipedRow } from "../src/components/scoopline-case-wiped-row";
import { ScooplineTastingCupsRow } from "../src/components/scoopline-tasting-cups-row";
import { ScooplineConeHolderRow } from "../src/components/scoopline-cone-holder-row";
import { ScooplineNapkinsToppedRow } from "../src/components/scoopline-napkins-topped-row";
import { ScooplineDryIcePackedRow } from "../src/components/scoopline-dry-ice-packed-row";
import { ScooplineSoldOutMarkedRow } from "../src/components/scoopline-sold-out-marked-row";
import { ScooplineTubsCoveredRow } from "../src/components/scoopline-tubs-covered-row";

describe("ice cream parlour counter", () => {
  it("ScooplineTakeawaySealedRow", () => {
    const { rerender } = render(<ScooplineTakeawaySealedRow />);
    expect(screen.getByText("Not sealed")).toBeTruthy();
    rerender(<ScooplineTakeawaySealedRow sealed />);
    expect(screen.getByText("Sealed")).toBeTruthy();
  });
  it("ScooplineNutFreeScoopRow", () => {
    const { rerender } = render(<ScooplineNutFreeScoopRow />);
    expect(screen.getByText("Not used")).toBeTruthy();
    rerender(<ScooplineNutFreeScoopRow used />);
    expect(screen.getByText("Used")).toBeTruthy();
  });
  it("ScooplineScoopRinsedRow", () => {
    const { rerender } = render(<ScooplineScoopRinsedRow />);
    expect(screen.getByText("Not rinsed")).toBeTruthy();
    rerender(<ScooplineScoopRinsedRow rinsed />);
    expect(screen.getByText("Rinsed")).toBeTruthy();
  });
  it("ScooplineTicketCalledRow", () => {
    const { rerender } = render(<ScooplineTicketCalledRow />);
    expect(screen.getByText("Not called")).toBeTruthy();
    rerender(<ScooplineTicketCalledRow called />);
    expect(screen.getByText("Called")).toBeTruthy();
  });
  it("ScooplineFloatCountedRow", () => {
    const { rerender } = render(<ScooplineFloatCountedRow />);
    expect(screen.getByText("Not counted")).toBeTruthy();
    rerender(<ScooplineFloatCountedRow counted />);
    expect(screen.getByText("Counted")).toBeTruthy();
  });
  it("ScooplineCaseWipedRow", () => {
    const { rerender } = render(<ScooplineCaseWipedRow />);
    expect(screen.getByText("Not wiped")).toBeTruthy();
    rerender(<ScooplineCaseWipedRow wiped />);
    expect(screen.getByText("Wiped")).toBeTruthy();
  });
  it("ScooplineTastingCupsRow", () => {
    const { rerender } = render(<ScooplineTastingCupsRow />);
    expect(screen.getByText("Not stocked")).toBeTruthy();
    rerender(<ScooplineTastingCupsRow stocked />);
    expect(screen.getByText("Stocked")).toBeTruthy();
  });
  it("ScooplineConeHolderRow", () => {
    const { rerender } = render(<ScooplineConeHolderRow />);
    expect(screen.getByText("Not handed over")).toBeTruthy();
    rerender(<ScooplineConeHolderRow handed />);
    expect(screen.getByText("Handed over")).toBeTruthy();
  });
  it("ScooplineNapkinsToppedRow", () => {
    const { rerender } = render(<ScooplineNapkinsToppedRow />);
    expect(screen.getByText("Not topped up")).toBeTruthy();
    rerender(<ScooplineNapkinsToppedRow topped />);
    expect(screen.getByText("Topped up")).toBeTruthy();
  });
  it("ScooplineDryIcePackedRow", () => {
    const { rerender } = render(<ScooplineDryIcePackedRow />);
    expect(screen.getByText("Not packed")).toBeTruthy();
    rerender(<ScooplineDryIcePackedRow packed />);
    expect(screen.getByText("Packed")).toBeTruthy();
  });
  it("ScooplineSoldOutMarkedRow", () => {
    const { rerender } = render(<ScooplineSoldOutMarkedRow />);
    expect(screen.getByText("Not marked")).toBeTruthy();
    rerender(<ScooplineSoldOutMarkedRow marked />);
    expect(screen.getByText("Marked")).toBeTruthy();
  });
  it("ScooplineTubsCoveredRow", () => {
    const { rerender } = render(<ScooplineTubsCoveredRow />);
    expect(screen.getByText("Uncovered")).toBeTruthy();
    rerender(<ScooplineTubsCoveredRow covered />);
    expect(screen.getByText("Covered")).toBeTruthy();
  });
});
