import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { PotterykilnClayWedgedRow } from "../src/components/potterykiln-clay-wedged-row";
import { PotterykilnPotsTrimmedRow } from "../src/components/potterykiln-pots-trimmed-row";
import { PotterykilnHandlesPulledRow } from "../src/components/potterykiln-handles-pulled-row";
import { PotterykilnBisqueUnloadedRow } from "../src/components/potterykiln-bisque-unloaded-row";
import { PotterykilnGlazeBucketsStirredRow } from "../src/components/potterykiln-glaze-buckets-stirred-row";
import { PotterykilnWheelHeadScrapedRow } from "../src/components/potterykiln-wheel-head-scraped-row";
import { PotterykilnTestTilesLabelledRow } from "../src/components/potterykiln-test-tiles-labelled-row";
import { PotterykilnPyrometricConesSetRow } from "../src/components/potterykiln-pyrometric-cones-set-row";
import { PotterykilnKilnVentOpenedRow } from "../src/components/potterykiln-kiln-vent-opened-row";
import { PotterykilnRespiratorsHungRow } from "../src/components/potterykiln-respirators-hung-row";
import { PotterykilnStudioRotaPinnedRow } from "../src/components/potterykiln-studio-rota-pinned-row";
import { PotterykilnSlipBucketsLiddedRow } from "../src/components/potterykiln-slip-buckets-lidded-row";

describe("potterykiln kiln room", () => {
  it("PotterykilnClayWedgedRow", () => {
    const { rerender } = render(<PotterykilnClayWedgedRow />);
    expect(screen.getByText("Not wedged")).toBeTruthy();
    rerender(<PotterykilnClayWedgedRow wedged />);
    expect(screen.getByText("Wedged")).toBeTruthy();
  });
  it("PotterykilnPotsTrimmedRow", () => {
    const { rerender } = render(<PotterykilnPotsTrimmedRow />);
    expect(screen.getByText("Not trimmed")).toBeTruthy();
    rerender(<PotterykilnPotsTrimmedRow trimmed />);
    expect(screen.getByText("Trimmed")).toBeTruthy();
  });
  it("PotterykilnHandlesPulledRow", () => {
    const { rerender } = render(<PotterykilnHandlesPulledRow />);
    expect(screen.getByText("Not pulled")).toBeTruthy();
    rerender(<PotterykilnHandlesPulledRow pulled />);
    expect(screen.getByText("Pulled")).toBeTruthy();
  });
  it("PotterykilnBisqueUnloadedRow", () => {
    const { rerender } = render(<PotterykilnBisqueUnloadedRow />);
    expect(screen.getByText("Not unloaded")).toBeTruthy();
    rerender(<PotterykilnBisqueUnloadedRow unloaded />);
    expect(screen.getByText("Unloaded")).toBeTruthy();
  });
  it("PotterykilnGlazeBucketsStirredRow", () => {
    const { rerender } = render(<PotterykilnGlazeBucketsStirredRow />);
    expect(screen.getByText("Not stirred")).toBeTruthy();
    rerender(<PotterykilnGlazeBucketsStirredRow stirred />);
    expect(screen.getByText("Stirred")).toBeTruthy();
  });
  it("PotterykilnWheelHeadScrapedRow", () => {
    const { rerender } = render(<PotterykilnWheelHeadScrapedRow />);
    expect(screen.getByText("Not scraped")).toBeTruthy();
    rerender(<PotterykilnWheelHeadScrapedRow scraped />);
    expect(screen.getByText("Scraped")).toBeTruthy();
  });
  it("PotterykilnTestTilesLabelledRow", () => {
    const { rerender } = render(<PotterykilnTestTilesLabelledRow />);
    expect(screen.getByText("Not labelled")).toBeTruthy();
    rerender(<PotterykilnTestTilesLabelledRow labelled />);
    expect(screen.getByText("Labelled")).toBeTruthy();
  });
  it("PotterykilnPyrometricConesSetRow", () => {
    const { rerender } = render(<PotterykilnPyrometricConesSetRow />);
    expect(screen.getByText("Not set")).toBeTruthy();
    rerender(<PotterykilnPyrometricConesSetRow set />);
    expect(screen.getByText("Set")).toBeTruthy();
  });
  it("PotterykilnKilnVentOpenedRow", () => {
    const { rerender } = render(<PotterykilnKilnVentOpenedRow />);
    expect(screen.getByText("Not opened")).toBeTruthy();
    rerender(<PotterykilnKilnVentOpenedRow opened />);
    expect(screen.getByText("Opened")).toBeTruthy();
  });
  it("PotterykilnRespiratorsHungRow", () => {
    const { rerender } = render(<PotterykilnRespiratorsHungRow />);
    expect(screen.getByText("Not hung")).toBeTruthy();
    rerender(<PotterykilnRespiratorsHungRow hung />);
    expect(screen.getByText("Hung")).toBeTruthy();
  });
  it("PotterykilnStudioRotaPinnedRow", () => {
    const { rerender } = render(<PotterykilnStudioRotaPinnedRow />);
    expect(screen.getByText("Not pinned")).toBeTruthy();
    rerender(<PotterykilnStudioRotaPinnedRow pinned />);
    expect(screen.getByText("Pinned")).toBeTruthy();
  });
  it("PotterykilnSlipBucketsLiddedRow", () => {
    const { rerender } = render(<PotterykilnSlipBucketsLiddedRow />);
    expect(screen.getByText("Not lidded")).toBeTruthy();
    rerender(<PotterykilnSlipBucketsLiddedRow lidded />);
    expect(screen.getByText("Lidded")).toBeTruthy();
  });
});
