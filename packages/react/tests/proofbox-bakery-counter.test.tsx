import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ProofboxStandingOrderSetRow } from "../src/components/proofbox-standing-order-set-row";
import { ProofboxDoughProvedRow } from "../src/components/proofbox-dough-proved-row";
import { ProofboxLoavesSlicedRow } from "../src/components/proofbox-loaves-sliced-row";
import { ProofboxTraysLoadedRow } from "../src/components/proofbox-trays-loaded-row";
import { ProofboxCratesStackedRow } from "../src/components/proofbox-crates-stacked-row";
import { ProofboxDeliveryNoteSignedRow } from "../src/components/proofbox-delivery-note-signed-row";
import { ProofboxBakeTimeLoggedRow } from "../src/components/proofbox-bake-time-logged-row";
import { ProofboxUseByLabelPrintedRow } from "../src/components/proofbox-use-by-label-printed-row";
import { ProofboxVanLoadedRow } from "../src/components/proofbox-van-loaded-row";
import { ProofboxShortOrderFlaggedRow } from "../src/components/proofbox-short-order-flagged-row";
import { ProofboxBreadBaggedRow } from "../src/components/proofbox-bread-bagged-row";
import { ProofboxReturnCratesCountedRow } from "../src/components/proofbox-return-crates-counted-row";

describe("bakery counter", () => {
  it("ProofboxStandingOrderSetRow", () => {
    const { rerender } = render(<ProofboxStandingOrderSetRow />);
    expect(screen.getByText("Not set")).toBeTruthy();
    rerender(<ProofboxStandingOrderSetRow set />);
    expect(screen.getByText("Set")).toBeTruthy();
  });
  it("ProofboxDoughProvedRow", () => {
    const { rerender } = render(<ProofboxDoughProvedRow />);
    expect(screen.getByText("Not proved")).toBeTruthy();
    rerender(<ProofboxDoughProvedRow proved />);
    expect(screen.getByText("Proved")).toBeTruthy();
  });
  it("ProofboxLoavesSlicedRow", () => {
    const { rerender } = render(<ProofboxLoavesSlicedRow />);
    expect(screen.getByText("Not sliced")).toBeTruthy();
    rerender(<ProofboxLoavesSlicedRow sliced />);
    expect(screen.getByText("Sliced")).toBeTruthy();
  });
  it("ProofboxTraysLoadedRow", () => {
    const { rerender } = render(<ProofboxTraysLoadedRow />);
    expect(screen.getByText("Not loaded")).toBeTruthy();
    rerender(<ProofboxTraysLoadedRow loaded />);
    expect(screen.getByText("Loaded")).toBeTruthy();
  });
  it("ProofboxCratesStackedRow", () => {
    const { rerender } = render(<ProofboxCratesStackedRow />);
    expect(screen.getByText("Not stacked")).toBeTruthy();
    rerender(<ProofboxCratesStackedRow stacked />);
    expect(screen.getByText("Stacked")).toBeTruthy();
  });
  it("ProofboxDeliveryNoteSignedRow", () => {
    const { rerender } = render(<ProofboxDeliveryNoteSignedRow />);
    expect(screen.getByText("Not signed")).toBeTruthy();
    rerender(<ProofboxDeliveryNoteSignedRow signed />);
    expect(screen.getByText("Signed")).toBeTruthy();
  });
  it("ProofboxBakeTimeLoggedRow", () => {
    const { rerender } = render(<ProofboxBakeTimeLoggedRow />);
    expect(screen.getByText("Not logged")).toBeTruthy();
    rerender(<ProofboxBakeTimeLoggedRow logged />);
    expect(screen.getByText("Logged")).toBeTruthy();
  });
  it("ProofboxUseByLabelPrintedRow", () => {
    const { rerender } = render(<ProofboxUseByLabelPrintedRow />);
    expect(screen.getByText("Not printed")).toBeTruthy();
    rerender(<ProofboxUseByLabelPrintedRow printed />);
    expect(screen.getByText("Printed")).toBeTruthy();
  });
  it("ProofboxVanLoadedRow", () => {
    const { rerender } = render(<ProofboxVanLoadedRow />);
    expect(screen.getByText("Not loaded")).toBeTruthy();
    rerender(<ProofboxVanLoadedRow loaded />);
    expect(screen.getByText("Loaded")).toBeTruthy();
  });
  it("ProofboxShortOrderFlaggedRow", () => {
    const { rerender } = render(<ProofboxShortOrderFlaggedRow />);
    expect(screen.getByText("Not flagged")).toBeTruthy();
    rerender(<ProofboxShortOrderFlaggedRow flagged />);
    expect(screen.getByText("Flagged")).toBeTruthy();
  });
  it("ProofboxBreadBaggedRow", () => {
    const { rerender } = render(<ProofboxBreadBaggedRow />);
    expect(screen.getByText("Not bagged")).toBeTruthy();
    rerender(<ProofboxBreadBaggedRow bagged />);
    expect(screen.getByText("Bagged")).toBeTruthy();
  });
  it("ProofboxReturnCratesCountedRow", () => {
    const { rerender } = render(<ProofboxReturnCratesCountedRow />);
    expect(screen.getByText("Not counted")).toBeTruthy();
    rerender(<ProofboxReturnCratesCountedRow counted />);
    expect(screen.getByText("Counted")).toBeTruthy();
  });
});
