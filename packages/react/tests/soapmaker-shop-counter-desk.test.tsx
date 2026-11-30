import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { SoapmakerLyeMeasuredRow } from "../src/components/soapmaker-lye-measured-row";
import { SoapmakerOilsBlendedRow } from "../src/components/soapmaker-oils-blended-row";
import { SoapmakerMouldLinedRow } from "../src/components/soapmaker-mould-lined-row";
import { SoapmakerScentAddedRow } from "../src/components/soapmaker-scent-added-row";
import { SoapmakerBatchPouredRow } from "../src/components/soapmaker-batch-poured-row";
import { SoapmakerLoafCutRow } from "../src/components/soapmaker-loaf-cut-row";
import { SoapmakerBarsCuredRow } from "../src/components/soapmaker-bars-cured-row";
import { SoapmakerBarsStampedRow } from "../src/components/soapmaker-bars-stamped-row";
import { SoapmakerBarsWeighedRow } from "../src/components/soapmaker-bars-weighed-row";
import { SoapmakerPaperBandWrappedRow } from "../src/components/soapmaker-paper-band-wrapped-row";
import { SoapmakerShelfRestockedRow } from "../src/components/soapmaker-shelf-restocked-row";
import { SoapmakerMarketBoxPackedRow } from "../src/components/soapmaker-market-box-packed-row";

describe("handmade soap workshop shop counter desk", () => {
  it("SoapmakerLyeMeasuredRow", () => {
    const { rerender } = render(<SoapmakerLyeMeasuredRow />);
    expect(screen.getByText("Not measured")).toBeTruthy();
    rerender(<SoapmakerLyeMeasuredRow measured />);
    expect(screen.getByText("Measured")).toBeTruthy();
  });
  it("SoapmakerOilsBlendedRow", () => {
    const { rerender } = render(<SoapmakerOilsBlendedRow />);
    expect(screen.getByText("Not blended")).toBeTruthy();
    rerender(<SoapmakerOilsBlendedRow blended />);
    expect(screen.getByText("Blended")).toBeTruthy();
  });
  it("SoapmakerMouldLinedRow", () => {
    const { rerender } = render(<SoapmakerMouldLinedRow />);
    expect(screen.getByText("Not lined")).toBeTruthy();
    rerender(<SoapmakerMouldLinedRow lined />);
    expect(screen.getByText("Lined")).toBeTruthy();
  });
  it("SoapmakerScentAddedRow", () => {
    const { rerender } = render(<SoapmakerScentAddedRow />);
    expect(screen.getByText("Scent not added")).toBeTruthy();
    rerender(<SoapmakerScentAddedRow scentAdded />);
    expect(screen.getByText("Scent added")).toBeTruthy();
  });
  it("SoapmakerBatchPouredRow", () => {
    const { rerender } = render(<SoapmakerBatchPouredRow />);
    expect(screen.getByText("Not poured")).toBeTruthy();
    rerender(<SoapmakerBatchPouredRow poured />);
    expect(screen.getByText("Poured")).toBeTruthy();
  });
  it("SoapmakerLoafCutRow", () => {
    const { rerender } = render(<SoapmakerLoafCutRow />);
    expect(screen.getByText("Not cut")).toBeTruthy();
    rerender(<SoapmakerLoafCutRow cut />);
    expect(screen.getByText("Cut")).toBeTruthy();
  });
  it("SoapmakerBarsCuredRow", () => {
    const { rerender } = render(<SoapmakerBarsCuredRow />);
    expect(screen.getByText("Not cured")).toBeTruthy();
    rerender(<SoapmakerBarsCuredRow cured />);
    expect(screen.getByText("Cured")).toBeTruthy();
  });
  it("SoapmakerBarsStampedRow", () => {
    const { rerender } = render(<SoapmakerBarsStampedRow />);
    expect(screen.getByText("Not stamped")).toBeTruthy();
    rerender(<SoapmakerBarsStampedRow stamped />);
    expect(screen.getByText("Stamped")).toBeTruthy();
  });
  it("SoapmakerBarsWeighedRow", () => {
    const { rerender } = render(<SoapmakerBarsWeighedRow />);
    expect(screen.getByText("Not weighed")).toBeTruthy();
    rerender(<SoapmakerBarsWeighedRow weighed />);
    expect(screen.getByText("Weighed")).toBeTruthy();
  });
  it("SoapmakerPaperBandWrappedRow", () => {
    const { rerender } = render(<SoapmakerPaperBandWrappedRow />);
    expect(screen.getByText("Not wrapped")).toBeTruthy();
    rerender(<SoapmakerPaperBandWrappedRow wrapped />);
    expect(screen.getByText("Wrapped")).toBeTruthy();
  });
  it("SoapmakerShelfRestockedRow", () => {
    const { rerender } = render(<SoapmakerShelfRestockedRow />);
    expect(screen.getByText("Not restocked")).toBeTruthy();
    rerender(<SoapmakerShelfRestockedRow restocked />);
    expect(screen.getByText("Restocked")).toBeTruthy();
  });
  it("SoapmakerMarketBoxPackedRow", () => {
    const { rerender } = render(<SoapmakerMarketBoxPackedRow />);
    expect(screen.getByText("Not packed")).toBeTruthy();
    rerender(<SoapmakerMarketBoxPackedRow packed />);
    expect(screen.getByText("Packed")).toBeTruthy();
  });
});
