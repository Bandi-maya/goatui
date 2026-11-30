import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { TeaswapTinsRefilledRow } from "../src/components/teaswap-tins-refilled-row";
import { TeaswapLeafWeighedOutRow } from "../src/components/teaswap-leaf-weighed-out-row";
import { TeaswapBlendNameStampedRow } from "../src/components/teaswap-blend-name-stamped-row";
import { TeaswapKettleBoiledRow } from "../src/components/teaswap-kettle-boiled-row";
import { TeaswapSteepTimerSetRow } from "../src/components/teaswap-steep-timer-set-row";
import { TeaswapSampleTeapotBrewedRow } from "../src/components/teaswap-sample-teapot-brewed-row";
import { TeaswapStrainersRinsedRow } from "../src/components/teaswap-strainers-rinsed-row";
import { TeaswapCaddySpoonsSetRow } from "../src/components/teaswap-caddy-spoons-set-row";
import { TeaswapOriginCardsProppedRow } from "../src/components/teaswap-origin-cards-propped-row";
import { TeaswapRefillPouchesStackedRow } from "../src/components/teaswap-refill-pouches-stacked-row";
import { TeaswapSwapBasketFilledRow } from "../src/components/teaswap-swap-basket-filled-row";
import { TeaswapCupStackCountedRow } from "../src/components/teaswap-cup-stack-counted-row";

describe("windscreen repair workshop desk", () => {
  it("TeaswapTinsRefilledRow", () => {
    const { rerender } = render(<TeaswapTinsRefilledRow />);
    expect(screen.getByText("Not refilled")).toBeTruthy();
    rerender(<TeaswapTinsRefilledRow refilled />);
    expect(screen.getByText("Refilled")).toBeTruthy();
  });
  it("TeaswapLeafWeighedOutRow", () => {
    const { rerender } = render(<TeaswapLeafWeighedOutRow />);
    expect(screen.getByText("Not weighed out")).toBeTruthy();
    rerender(<TeaswapLeafWeighedOutRow weighed />);
    expect(screen.getByText("Weighed out")).toBeTruthy();
  });
  it("TeaswapBlendNameStampedRow", () => {
    const { rerender } = render(<TeaswapBlendNameStampedRow />);
    expect(screen.getByText("Not stamped")).toBeTruthy();
    rerender(<TeaswapBlendNameStampedRow stamped />);
    expect(screen.getByText("Stamped")).toBeTruthy();
  });
  it("TeaswapKettleBoiledRow", () => {
    const { rerender } = render(<TeaswapKettleBoiledRow />);
    expect(screen.getByText("Not boiled")).toBeTruthy();
    rerender(<TeaswapKettleBoiledRow boiled />);
    expect(screen.getByText("Boiled")).toBeTruthy();
  });
  it("TeaswapSteepTimerSetRow", () => {
    const { rerender } = render(<TeaswapSteepTimerSetRow />);
    expect(screen.getByText("Not set")).toBeTruthy();
    rerender(<TeaswapSteepTimerSetRow set />);
    expect(screen.getByText("Set")).toBeTruthy();
  });
  it("TeaswapSampleTeapotBrewedRow", () => {
    const { rerender } = render(<TeaswapSampleTeapotBrewedRow />);
    expect(screen.getByText("Not brewed")).toBeTruthy();
    rerender(<TeaswapSampleTeapotBrewedRow brewed />);
    expect(screen.getByText("Brewed")).toBeTruthy();
  });
  it("TeaswapStrainersRinsedRow", () => {
    const { rerender } = render(<TeaswapStrainersRinsedRow />);
    expect(screen.getByText("Not rinsed")).toBeTruthy();
    rerender(<TeaswapStrainersRinsedRow rinsed />);
    expect(screen.getByText("Rinsed")).toBeTruthy();
  });
  it("TeaswapCaddySpoonsSetRow", () => {
    const { rerender } = render(<TeaswapCaddySpoonsSetRow />);
    expect(screen.getByText("Not set")).toBeTruthy();
    rerender(<TeaswapCaddySpoonsSetRow set />);
    expect(screen.getByText("Set")).toBeTruthy();
  });
  it("TeaswapOriginCardsProppedRow", () => {
    const { rerender } = render(<TeaswapOriginCardsProppedRow />);
    expect(screen.getByText("Not propped")).toBeTruthy();
    rerender(<TeaswapOriginCardsProppedRow propped />);
    expect(screen.getByText("Propped")).toBeTruthy();
  });
  it("TeaswapRefillPouchesStackedRow", () => {
    const { rerender } = render(<TeaswapRefillPouchesStackedRow />);
    expect(screen.getByText("Not stacked")).toBeTruthy();
    rerender(<TeaswapRefillPouchesStackedRow stacked />);
    expect(screen.getByText("Stacked")).toBeTruthy();
  });
  it("TeaswapSwapBasketFilledRow", () => {
    const { rerender } = render(<TeaswapSwapBasketFilledRow />);
    expect(screen.getByText("Not filled")).toBeTruthy();
    rerender(<TeaswapSwapBasketFilledRow filled />);
    expect(screen.getByText("Filled")).toBeTruthy();
  });
  it("TeaswapCupStackCountedRow", () => {
    const { rerender } = render(<TeaswapCupStackCountedRow />);
    expect(screen.getByText("Not counted")).toBeTruthy();
    rerender(<TeaswapCupStackCountedRow counted />);
    expect(screen.getByText("Counted")).toBeTruthy();
  });
});
