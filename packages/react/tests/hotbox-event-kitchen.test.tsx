import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { HotboxHeadcountConfirmedRow } from "../src/components/hotbox-headcount-confirmed-row";
import { HotboxMenuTastingHeldRow } from "../src/components/hotbox-menu-tasting-held-row";
import { HotboxCanapesAssembledRow } from "../src/components/hotbox-canapes-assembled-row";
import { HotboxChafingFuelLitRow } from "../src/components/hotbox-chafing-fuel-lit-row";
import { HotboxHotBoxPreheatedRow } from "../src/components/hotbox-hot-box-preheated-row";
import { HotboxColdBagsPackedRow } from "../src/components/hotbox-cold-bags-packed-row";
import { HotboxCutleryCountedRow } from "../src/components/hotbox-cutlery-counted-row";
import { HotboxLinenOrderedRow } from "../src/components/hotbox-linen-ordered-row";
import { HotboxStaffBriefedRow } from "../src/components/hotbox-staff-briefed-row";
import { HotboxDishLabelsSetRow } from "../src/components/hotbox-dish-labels-set-row";
import { HotboxKitchenAccessConfirmedRow } from "../src/components/hotbox-kitchen-access-confirmed-row";
import { HotboxEquipmentReturnedRow } from "../src/components/hotbox-equipment-returned-row";

describe("event kitchen", () => {
  it("HotboxHeadcountConfirmedRow", () => {
    const { rerender } = render(<HotboxHeadcountConfirmedRow />);
    expect(screen.getByText("Not confirmed")).toBeTruthy();
    rerender(<HotboxHeadcountConfirmedRow confirmed />);
    expect(screen.getByText("Confirmed")).toBeTruthy();
  });
  it("HotboxMenuTastingHeldRow", () => {
    const { rerender } = render(<HotboxMenuTastingHeldRow />);
    expect(screen.getByText("Not held")).toBeTruthy();
    rerender(<HotboxMenuTastingHeldRow held />);
    expect(screen.getByText("Held")).toBeTruthy();
  });
  it("HotboxCanapesAssembledRow", () => {
    const { rerender } = render(<HotboxCanapesAssembledRow />);
    expect(screen.getByText("Not assembled")).toBeTruthy();
    rerender(<HotboxCanapesAssembledRow assembled />);
    expect(screen.getByText("Assembled")).toBeTruthy();
  });
  it("HotboxChafingFuelLitRow", () => {
    const { rerender } = render(<HotboxChafingFuelLitRow />);
    expect(screen.getByText("Not lit")).toBeTruthy();
    rerender(<HotboxChafingFuelLitRow lit />);
    expect(screen.getByText("Lit")).toBeTruthy();
  });
  it("HotboxHotBoxPreheatedRow", () => {
    const { rerender } = render(<HotboxHotBoxPreheatedRow />);
    expect(screen.getByText("Not preheated")).toBeTruthy();
    rerender(<HotboxHotBoxPreheatedRow preheated />);
    expect(screen.getByText("Preheated")).toBeTruthy();
  });
  it("HotboxColdBagsPackedRow", () => {
    const { rerender } = render(<HotboxColdBagsPackedRow />);
    expect(screen.getByText("Not packed")).toBeTruthy();
    rerender(<HotboxColdBagsPackedRow packed />);
    expect(screen.getByText("Packed")).toBeTruthy();
  });
  it("HotboxCutleryCountedRow", () => {
    const { rerender } = render(<HotboxCutleryCountedRow />);
    expect(screen.getByText("Not counted")).toBeTruthy();
    rerender(<HotboxCutleryCountedRow counted />);
    expect(screen.getByText("Counted")).toBeTruthy();
  });
  it("HotboxLinenOrderedRow", () => {
    const { rerender } = render(<HotboxLinenOrderedRow />);
    expect(screen.getByText("Not ordered")).toBeTruthy();
    rerender(<HotboxLinenOrderedRow ordered />);
    expect(screen.getByText("Ordered")).toBeTruthy();
  });
  it("HotboxStaffBriefedRow", () => {
    const { rerender } = render(<HotboxStaffBriefedRow />);
    expect(screen.getByText("Not briefed")).toBeTruthy();
    rerender(<HotboxStaffBriefedRow briefed />);
    expect(screen.getByText("Briefed")).toBeTruthy();
  });
  it("HotboxDishLabelsSetRow", () => {
    const { rerender } = render(<HotboxDishLabelsSetRow />);
    expect(screen.getByText("Not set")).toBeTruthy();
    rerender(<HotboxDishLabelsSetRow set />);
    expect(screen.getByText("Set")).toBeTruthy();
  });
  it("HotboxKitchenAccessConfirmedRow", () => {
    const { rerender } = render(<HotboxKitchenAccessConfirmedRow />);
    expect(screen.getByText("Not confirmed")).toBeTruthy();
    rerender(<HotboxKitchenAccessConfirmedRow confirmed />);
    expect(screen.getByText("Confirmed")).toBeTruthy();
  });
  it("HotboxEquipmentReturnedRow", () => {
    const { rerender } = render(<HotboxEquipmentReturnedRow />);
    expect(screen.getByText("Not returned")).toBeTruthy();
    rerender(<HotboxEquipmentReturnedRow returned />);
    expect(screen.getByText("Returned")).toBeTruthy();
  });
});
