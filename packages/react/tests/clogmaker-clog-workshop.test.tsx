import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ClogmakerAlderBlocksSelectedRow } from "../src/components/clogmaker-alder-blocks-selected-row";
import { ClogmakerBlocksRoughShapedRow } from "../src/components/clogmaker-blocks-rough-shaped-row";
import { ClogmakerFootbedsHollowedRow } from "../src/components/clogmaker-footbeds-hollowed-row";
import { ClogmakerToesCutRow } from "../src/components/clogmaker-toes-cut-row";
import { ClogmakerPairsMatchedRow } from "../src/components/clogmaker-pairs-matched-row";
import { ClogmakerHeelsRaspedRow } from "../src/components/clogmaker-heels-rasped-row";
import { ClogmakerClogsSmoothedRow } from "../src/components/clogmaker-clogs-smoothed-row";
import { ClogmakerLeatherUppersTackedRow } from "../src/components/clogmaker-leather-uppers-tacked-row";
import { ClogmakerClogsRackDriedRow } from "../src/components/clogmaker-clogs-rack-dried-row";
import { ClogmakerFootTemplateTracedRow } from "../src/components/clogmaker-foot-template-traced-row";
import { ClogmakerKnifeGuardFittedRow } from "../src/components/clogmaker-knife-guard-fitted-row";
import { ClogmakerOrderSlipPinnedRow } from "../src/components/clogmaker-order-slip-pinned-row";

describe("clogmaker clog workshop", () => {
  it("ClogmakerAlderBlocksSelectedRow", () => {
    const { rerender } = render(<ClogmakerAlderBlocksSelectedRow />);
    expect(screen.getByText("Not selected")).toBeTruthy();
    rerender(<ClogmakerAlderBlocksSelectedRow selected />);
    expect(screen.getByText("Selected")).toBeTruthy();
  });
  it("ClogmakerBlocksRoughShapedRow", () => {
    const { rerender } = render(<ClogmakerBlocksRoughShapedRow />);
    expect(screen.getByText("Not shaped")).toBeTruthy();
    rerender(<ClogmakerBlocksRoughShapedRow shaped />);
    expect(screen.getByText("Shaped")).toBeTruthy();
  });
  it("ClogmakerFootbedsHollowedRow", () => {
    const { rerender } = render(<ClogmakerFootbedsHollowedRow />);
    expect(screen.getByText("Not hollowed")).toBeTruthy();
    rerender(<ClogmakerFootbedsHollowedRow hollowed />);
    expect(screen.getByText("Hollowed")).toBeTruthy();
  });
  it("ClogmakerToesCutRow", () => {
    const { rerender } = render(<ClogmakerToesCutRow />);
    expect(screen.getByText("Not cut")).toBeTruthy();
    rerender(<ClogmakerToesCutRow cut />);
    expect(screen.getByText("Cut")).toBeTruthy();
  });
  it("ClogmakerPairsMatchedRow", () => {
    const { rerender } = render(<ClogmakerPairsMatchedRow />);
    expect(screen.getByText("Not matched")).toBeTruthy();
    rerender(<ClogmakerPairsMatchedRow matched />);
    expect(screen.getByText("Matched")).toBeTruthy();
  });
  it("ClogmakerHeelsRaspedRow", () => {
    const { rerender } = render(<ClogmakerHeelsRaspedRow />);
    expect(screen.getByText("Not rasped")).toBeTruthy();
    rerender(<ClogmakerHeelsRaspedRow rasped />);
    expect(screen.getByText("Rasped")).toBeTruthy();
  });
  it("ClogmakerClogsSmoothedRow", () => {
    const { rerender } = render(<ClogmakerClogsSmoothedRow />);
    expect(screen.getByText("Not smoothed")).toBeTruthy();
    rerender(<ClogmakerClogsSmoothedRow smoothed />);
    expect(screen.getByText("Smoothed")).toBeTruthy();
  });
  it("ClogmakerLeatherUppersTackedRow", () => {
    const { rerender } = render(<ClogmakerLeatherUppersTackedRow />);
    expect(screen.getByText("Not tacked")).toBeTruthy();
    rerender(<ClogmakerLeatherUppersTackedRow tacked />);
    expect(screen.getByText("Tacked")).toBeTruthy();
  });
  it("ClogmakerClogsRackDriedRow", () => {
    const { rerender } = render(<ClogmakerClogsRackDriedRow />);
    expect(screen.getByText("Not dried")).toBeTruthy();
    rerender(<ClogmakerClogsRackDriedRow dried />);
    expect(screen.getByText("Dried")).toBeTruthy();
  });
  it("ClogmakerFootTemplateTracedRow", () => {
    const { rerender } = render(<ClogmakerFootTemplateTracedRow />);
    expect(screen.getByText("Not traced")).toBeTruthy();
    rerender(<ClogmakerFootTemplateTracedRow traced />);
    expect(screen.getByText("Traced")).toBeTruthy();
  });
  it("ClogmakerKnifeGuardFittedRow", () => {
    const { rerender } = render(<ClogmakerKnifeGuardFittedRow />);
    expect(screen.getByText("Not fitted")).toBeTruthy();
    rerender(<ClogmakerKnifeGuardFittedRow fitted />);
    expect(screen.getByText("Fitted")).toBeTruthy();
  });
  it("ClogmakerOrderSlipPinnedRow", () => {
    const { rerender } = render(<ClogmakerOrderSlipPinnedRow />);
    expect(screen.getByText("Not pinned")).toBeTruthy();
    rerender(<ClogmakerOrderSlipPinnedRow pinned />);
    expect(screen.getByText("Pinned")).toBeTruthy();
  });
});
