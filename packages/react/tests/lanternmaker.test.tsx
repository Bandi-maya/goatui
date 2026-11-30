import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { LanternmakerBambooStripRow, LanternmakerTissueRollRow, LanternmakerPastePotRow, LanternmakerFrameWireRow, LanternmakerTasselBundleRow, LanternmakerTealightTrayRow, LanternmakerDryingLineRow, LanternmakerCraftKnifeRow, LanternmakerLabelSheetRow, LanternmakerFoldingJigRow, LanternmakerFuseCordRow, LanternmakerShowcaseHookRow } from "../src";

describe("lanternmaker rows", () => {
  it("LanternmakerBambooStripRow says Split or Whole", () => {
    const { rerender } = render(<LanternmakerBambooStripRow strips="Strips for the small frame" split />);
    expect(screen.getByText("Strips for the small frame")).toBeInTheDocument();
    expect(screen.getByText("Split")).toBeInTheDocument();
    rerender(<LanternmakerBambooStripRow strips="Strips for the large frame" split={false} />);
    expect(screen.getByText("Strips for the large frame")).toBeInTheDocument();
    expect(screen.getByText("Whole")).toBeInTheDocument();
  });
  it("LanternmakerTissueRollRow says Loaded or Empty", () => {
    const { rerender } = render(<LanternmakerTissueRollRow roll="Roll of red tissue" loaded />);
    expect(screen.getByText("Roll of red tissue")).toBeInTheDocument();
    expect(screen.getByText("Loaded")).toBeInTheDocument();
    rerender(<LanternmakerTissueRollRow roll="Roll of gold tissue" loaded={false} />);
    expect(screen.getByText("Roll of gold tissue")).toBeInTheDocument();
    expect(screen.getByText("Empty")).toBeInTheDocument();
  });
  it("LanternmakerPastePotRow says Fresh or Stale", () => {
    const { rerender } = render(<LanternmakerPastePotRow paste="Pot on the long bench" fresh />);
    expect(screen.getByText("Pot on the long bench")).toBeInTheDocument();
    expect(screen.getByText("Fresh")).toBeInTheDocument();
    rerender(<LanternmakerPastePotRow paste="Pot on the side bench" fresh={false} />);
    expect(screen.getByText("Pot on the side bench")).toBeInTheDocument();
    expect(screen.getByText("Stale")).toBeInTheDocument();
  });
  it("LanternmakerFrameWireRow says Bent or Straight", () => {
    const { rerender } = render(<LanternmakerFrameWireRow wire="Wire for the round shade" bent />);
    expect(screen.getByText("Wire for the round shade")).toBeInTheDocument();
    expect(screen.getByText("Bent")).toBeInTheDocument();
    rerender(<LanternmakerFrameWireRow wire="Wire for the square shade" bent={false} />);
    expect(screen.getByText("Wire for the square shade")).toBeInTheDocument();
    expect(screen.getByText("Straight")).toBeInTheDocument();
  });
  it("LanternmakerTasselBundleRow says Tied or Untied", () => {
    const { rerender } = render(<LanternmakerTasselBundleRow tassels="Tassels in red" tied />);
    expect(screen.getByText("Tassels in red")).toBeInTheDocument();
    expect(screen.getByText("Tied")).toBeInTheDocument();
    rerender(<LanternmakerTasselBundleRow tassels="Tassels in white" tied={false} />);
    expect(screen.getByText("Tassels in white")).toBeInTheDocument();
    expect(screen.getByText("Untied")).toBeInTheDocument();
  });
  it("LanternmakerTealightTrayRow says Boxed or Loose", () => {
    const { rerender } = render(<LanternmakerTealightTrayRow tealights="Tray of unscented lights" boxed />);
    expect(screen.getByText("Tray of unscented lights")).toBeInTheDocument();
    expect(screen.getByText("Boxed")).toBeInTheDocument();
    rerender(<LanternmakerTealightTrayRow tealights="Tray of scented lights" boxed={false} />);
    expect(screen.getByText("Tray of scented lights")).toBeInTheDocument();
    expect(screen.getByText("Loose")).toBeInTheDocument();
  });
  it("LanternmakerDryingLineRow says Busy or Clear", () => {
    const { rerender } = render(<LanternmakerDryingLineRow line="Line by the window" busy />);
    expect(screen.getByText("Line by the window")).toBeInTheDocument();
    expect(screen.getByText("Busy")).toBeInTheDocument();
    rerender(<LanternmakerDryingLineRow line="Line by the stairs" busy={false} />);
    expect(screen.getByText("Line by the stairs")).toBeInTheDocument();
    expect(screen.getByText("Clear")).toBeInTheDocument();
  });
  it("LanternmakerCraftKnifeRow says Sheathed or Bare", () => {
    const { rerender } = render(<LanternmakerCraftKnifeRow knife="Knife at bench one" sheathed />);
    expect(screen.getByText("Knife at bench one")).toBeInTheDocument();
    expect(screen.getByText("Sheathed")).toBeInTheDocument();
    rerender(<LanternmakerCraftKnifeRow knife="Knife at bench two" sheathed={false} />);
    expect(screen.getByText("Knife at bench two")).toBeInTheDocument();
    expect(screen.getByText("Bare")).toBeInTheDocument();
  });
  it("LanternmakerLabelSheetRow says Printed or Blank", () => {
    const { rerender } = render(<LanternmakerLabelSheetRow labels="Labels for the market stall" printed />);
    expect(screen.getByText("Labels for the market stall")).toBeInTheDocument();
    expect(screen.getByText("Printed")).toBeInTheDocument();
    rerender(<LanternmakerLabelSheetRow labels="Labels for the shop shelf" printed={false} />);
    expect(screen.getByText("Labels for the shop shelf")).toBeInTheDocument();
    expect(screen.getByText("Blank")).toBeInTheDocument();
  });
  it("LanternmakerFoldingJigRow says Set up or Packed away", () => {
    const { rerender } = render(<LanternmakerFoldingJigRow jig="Jig for the tall shade" setUp />);
    expect(screen.getByText("Jig for the tall shade")).toBeInTheDocument();
    expect(screen.getByText("Set up")).toBeInTheDocument();
    rerender(<LanternmakerFoldingJigRow jig="Jig for the short shade" setUp={false} />);
    expect(screen.getByText("Jig for the short shade")).toBeInTheDocument();
    expect(screen.getByText("Packed away")).toBeInTheDocument();
  });
  it("LanternmakerFuseCordRow says Tested or Untested", () => {
    const { rerender } = render(<LanternmakerFuseCordRow cord="Cord on the first reel" tested />);
    expect(screen.getByText("Cord on the first reel")).toBeInTheDocument();
    expect(screen.getByText("Tested")).toBeInTheDocument();
    rerender(<LanternmakerFuseCordRow cord="Cord on the second reel" tested={false} />);
    expect(screen.getByText("Cord on the second reel")).toBeInTheDocument();
    expect(screen.getByText("Untested")).toBeInTheDocument();
  });
  it("LanternmakerShowcaseHookRow says Lit or Dark", () => {
    const { rerender } = render(<LanternmakerShowcaseHookRow hooks="Hooks over the door" lit />);
    expect(screen.getByText("Hooks over the door")).toBeInTheDocument();
    expect(screen.getByText("Lit")).toBeInTheDocument();
    rerender(<LanternmakerShowcaseHookRow hooks="Hooks over the window" lit={false} />);
    expect(screen.getByText("Hooks over the window")).toBeInTheDocument();
    expect(screen.getByText("Dark")).toBeInTheDocument();
  });
});
