import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { BridalGownTriedOnRow } from "../src/components/bridal-gown-tried-on-row";
import { BridalVeilChosenRow } from "../src/components/bridal-veil-chosen-row";
import { BridalHemMarkedRow } from "../src/components/bridal-hem-marked-row";
import { BridalBustlePinnedRow } from "../src/components/bridal-bustle-pinned-row";
import { BridalBridesmaidFittingBookedRow } from "../src/components/bridal-bridesmaid-fitting-booked-row";
import { BridalShoesBroughtRow } from "../src/components/bridal-shoes-brought-row";
import { BridalUndergarmentFittedRow } from "../src/components/bridal-undergarment-fitted-row";
import { BridalOrderPlacedRow } from "../src/components/bridal-order-placed-row";
import { BridalSwatchSentRow } from "../src/components/bridal-swatch-sent-row";
import { BridalGownSteamedRow } from "../src/components/bridal-gown-steamed-row";
import { BridalCollectionDateSetRow } from "../src/components/bridal-collection-date-set-row";
import { BridalSashAddedRow } from "../src/components/bridal-sash-added-row";

describe("dress boutique", () => {
  it("BridalGownTriedOnRow", () => {
    const { rerender } = render(<BridalGownTriedOnRow />);
    expect(screen.getByText("Not tried on")).toBeTruthy();
    rerender(<BridalGownTriedOnRow tried />);
    expect(screen.getByText("Tried on")).toBeTruthy();
  });
  it("BridalVeilChosenRow", () => {
    const { rerender } = render(<BridalVeilChosenRow />);
    expect(screen.getByText("Not chosen")).toBeTruthy();
    rerender(<BridalVeilChosenRow chosen />);
    expect(screen.getByText("Chosen")).toBeTruthy();
  });
  it("BridalHemMarkedRow", () => {
    const { rerender } = render(<BridalHemMarkedRow />);
    expect(screen.getByText("Not marked")).toBeTruthy();
    rerender(<BridalHemMarkedRow marked />);
    expect(screen.getByText("Marked")).toBeTruthy();
  });
  it("BridalBustlePinnedRow", () => {
    const { rerender } = render(<BridalBustlePinnedRow />);
    expect(screen.getByText("Not pinned")).toBeTruthy();
    rerender(<BridalBustlePinnedRow pinned />);
    expect(screen.getByText("Pinned")).toBeTruthy();
  });
  it("BridalBridesmaidFittingBookedRow", () => {
    const { rerender } = render(<BridalBridesmaidFittingBookedRow />);
    expect(screen.getByText("Not booked")).toBeTruthy();
    rerender(<BridalBridesmaidFittingBookedRow booked />);
    expect(screen.getByText("Booked")).toBeTruthy();
  });
  it("BridalShoesBroughtRow", () => {
    const { rerender } = render(<BridalShoesBroughtRow />);
    expect(screen.getByText("Not brought")).toBeTruthy();
    rerender(<BridalShoesBroughtRow brought />);
    expect(screen.getByText("Brought")).toBeTruthy();
  });
  it("BridalUndergarmentFittedRow", () => {
    const { rerender } = render(<BridalUndergarmentFittedRow />);
    expect(screen.getByText("Not fitted")).toBeTruthy();
    rerender(<BridalUndergarmentFittedRow fitted />);
    expect(screen.getByText("Fitted")).toBeTruthy();
  });
  it("BridalOrderPlacedRow", () => {
    const { rerender } = render(<BridalOrderPlacedRow />);
    expect(screen.getByText("Not placed")).toBeTruthy();
    rerender(<BridalOrderPlacedRow placed />);
    expect(screen.getByText("Placed")).toBeTruthy();
  });
  it("BridalSwatchSentRow", () => {
    const { rerender } = render(<BridalSwatchSentRow />);
    expect(screen.getByText("Not sent")).toBeTruthy();
    rerender(<BridalSwatchSentRow sent />);
    expect(screen.getByText("Sent")).toBeTruthy();
  });
  it("BridalGownSteamedRow", () => {
    const { rerender } = render(<BridalGownSteamedRow />);
    expect(screen.getByText("Not steamed")).toBeTruthy();
    rerender(<BridalGownSteamedRow steamed />);
    expect(screen.getByText("Steamed")).toBeTruthy();
  });
  it("BridalCollectionDateSetRow", () => {
    const { rerender } = render(<BridalCollectionDateSetRow />);
    expect(screen.getByText("Not set")).toBeTruthy();
    rerender(<BridalCollectionDateSetRow set />);
    expect(screen.getByText("Set")).toBeTruthy();
  });
  it("BridalSashAddedRow", () => {
    const { rerender } = render(<BridalSashAddedRow />);
    expect(screen.getByText("Not added")).toBeTruthy();
    rerender(<BridalSashAddedRow added />);
    expect(screen.getByText("Added")).toBeTruthy();
  });
});
