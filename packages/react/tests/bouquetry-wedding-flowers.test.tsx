import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { BouquetryPaletteApprovedRow } from "../src/components/bouquetry-palette-approved-row";
import { BouquetryCentrepiecesCountedRow } from "../src/components/bouquetry-centrepieces-counted-row";
import { BouquetryCeremonyArchBuiltRow } from "../src/components/bouquetry-ceremony-arch-built-row";
import { BouquetryAislePetalsBaggedRow } from "../src/components/bouquetry-aisle-petals-bagged-row";
import { BouquetryVenueAccessConfirmedRow } from "../src/components/bouquetry-venue-access-confirmed-row";
import { BouquetryInstallTimeBookedRow } from "../src/components/bouquetry-install-time-booked-row";
import { BouquetryBucketsConditionedRow } from "../src/components/bouquetry-buckets-conditioned-row";
import { BouquetryCorsageBoxedRow } from "../src/components/bouquetry-corsage-boxed-row";
import { BouquetryCakeFlowersMatchedRow } from "../src/components/bouquetry-cake-flowers-matched-row";
import { BouquetryProofPhotoTakenRow } from "../src/components/bouquetry-proof-photo-taken-row";
import { BouquetryVanChilledRow } from "../src/components/bouquetry-van-chilled-row";
import { BouquetryPickupAfterEventRow } from "../src/components/bouquetry-pickup-after-event-row";

describe("wedding flowers studio", () => {
  it("BouquetryPaletteApprovedRow", () => {
    const { rerender } = render(<BouquetryPaletteApprovedRow />);
    expect(screen.getByText("Not approved")).toBeTruthy();
    rerender(<BouquetryPaletteApprovedRow approved />);
    expect(screen.getByText("Approved")).toBeTruthy();
  });
  it("BouquetryCentrepiecesCountedRow", () => {
    const { rerender } = render(<BouquetryCentrepiecesCountedRow />);
    expect(screen.getByText("Not counted")).toBeTruthy();
    rerender(<BouquetryCentrepiecesCountedRow counted />);
    expect(screen.getByText("Counted")).toBeTruthy();
  });
  it("BouquetryCeremonyArchBuiltRow", () => {
    const { rerender } = render(<BouquetryCeremonyArchBuiltRow />);
    expect(screen.getByText("Not built")).toBeTruthy();
    rerender(<BouquetryCeremonyArchBuiltRow built />);
    expect(screen.getByText("Built")).toBeTruthy();
  });
  it("BouquetryAislePetalsBaggedRow", () => {
    const { rerender } = render(<BouquetryAislePetalsBaggedRow />);
    expect(screen.getByText("Not bagged")).toBeTruthy();
    rerender(<BouquetryAislePetalsBaggedRow bagged />);
    expect(screen.getByText("Bagged")).toBeTruthy();
  });
  it("BouquetryVenueAccessConfirmedRow", () => {
    const { rerender } = render(<BouquetryVenueAccessConfirmedRow />);
    expect(screen.getByText("Not confirmed")).toBeTruthy();
    rerender(<BouquetryVenueAccessConfirmedRow confirmed />);
    expect(screen.getByText("Confirmed")).toBeTruthy();
  });
  it("BouquetryInstallTimeBookedRow", () => {
    const { rerender } = render(<BouquetryInstallTimeBookedRow />);
    expect(screen.getByText("Not booked")).toBeTruthy();
    rerender(<BouquetryInstallTimeBookedRow booked />);
    expect(screen.getByText("Booked")).toBeTruthy();
  });
  it("BouquetryBucketsConditionedRow", () => {
    const { rerender } = render(<BouquetryBucketsConditionedRow />);
    expect(screen.getByText("Not conditioned")).toBeTruthy();
    rerender(<BouquetryBucketsConditionedRow conditioned />);
    expect(screen.getByText("Conditioned")).toBeTruthy();
  });
  it("BouquetryCorsageBoxedRow", () => {
    const { rerender } = render(<BouquetryCorsageBoxedRow />);
    expect(screen.getByText("Not boxed")).toBeTruthy();
    rerender(<BouquetryCorsageBoxedRow boxed />);
    expect(screen.getByText("Boxed")).toBeTruthy();
  });
  it("BouquetryCakeFlowersMatchedRow", () => {
    const { rerender } = render(<BouquetryCakeFlowersMatchedRow />);
    expect(screen.getByText("Not matched")).toBeTruthy();
    rerender(<BouquetryCakeFlowersMatchedRow matched />);
    expect(screen.getByText("Matched")).toBeTruthy();
  });
  it("BouquetryProofPhotoTakenRow", () => {
    const { rerender } = render(<BouquetryProofPhotoTakenRow />);
    expect(screen.getByText("Not taken")).toBeTruthy();
    rerender(<BouquetryProofPhotoTakenRow taken />);
    expect(screen.getByText("Taken")).toBeTruthy();
  });
  it("BouquetryVanChilledRow", () => {
    const { rerender } = render(<BouquetryVanChilledRow />);
    expect(screen.getByText("Not chilled")).toBeTruthy();
    rerender(<BouquetryVanChilledRow chilled />);
    expect(screen.getByText("Chilled")).toBeTruthy();
  });
  it("BouquetryPickupAfterEventRow", () => {
    const { rerender } = render(<BouquetryPickupAfterEventRow />);
    expect(screen.getByText("Not booked")).toBeTruthy();
    rerender(<BouquetryPickupAfterEventRow booked />);
    expect(screen.getByText("Booked")).toBeTruthy();
  });
});
