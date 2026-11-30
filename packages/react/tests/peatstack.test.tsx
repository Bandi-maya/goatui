import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { PeatstackTurfSpadeRow, PeatstackCutSodRow, PeatstackFootingRow, PeatstackWindrowRow, PeatstackReekRow, PeatstackTarpRow, PeatstackCreelRow, PeatstackTurfForkRow, PeatstackSedgeRow, PeatstackHurdleRow, PeatstackBillhookRow, PeatstackBesomRow } from "../src";

describe("peatstack rows", () => {
  it("PeatstackTurfSpadeRow says Sharp or Blunt", () => {
    const { rerender } = render(<PeatstackTurfSpadeRow spade="Spade at the cutting bank" sharp />);
    expect(screen.getByText("Spade at the cutting bank")).toBeInTheDocument();
    expect(screen.getByText("Sharp")).toBeInTheDocument();
    rerender(<PeatstackTurfSpadeRow spade="Spade by the shed door" sharp={false} />);
    expect(screen.getByText("Spade by the shed door")).toBeInTheDocument();
    expect(screen.getByText("Blunt")).toBeInTheDocument();
  });
  it("PeatstackCutSodRow says Firm or Crumbly", () => {
    const { rerender } = render(<PeatstackCutSodRow sod="Sod from the lower bank" firm />);
    expect(screen.getByText("Sod from the lower bank")).toBeInTheDocument();
    expect(screen.getByText("Firm")).toBeInTheDocument();
    rerender(<PeatstackCutSodRow sod="Sod from the upper bank" firm={false} />);
    expect(screen.getByText("Sod from the upper bank")).toBeInTheDocument();
    expect(screen.getByText("Crumbly")).toBeInTheDocument();
  });
  it("PeatstackFootingRow says Turned or Unturned", () => {
    const { rerender } = render(<PeatstackFootingRow footing="Footing on the near ridge" turned />);
    expect(screen.getByText("Footing on the near ridge")).toBeInTheDocument();
    expect(screen.getByText("Turned")).toBeInTheDocument();
    rerender(<PeatstackFootingRow footing="Footing on the far ridge" turned={false} />);
    expect(screen.getByText("Footing on the far ridge")).toBeInTheDocument();
    expect(screen.getByText("Unturned")).toBeInTheDocument();
  });
  it("PeatstackWindrowRow says Gathered or Standing", () => {
    const { rerender } = render(<PeatstackWindrowRow windrow="Windrow along the ditch" gathered />);
    expect(screen.getByText("Windrow along the ditch")).toBeInTheDocument();
    expect(screen.getByText("Gathered")).toBeInTheDocument();
    rerender(<PeatstackWindrowRow windrow="Windrow along the track" gathered={false} />);
    expect(screen.getByText("Windrow along the track")).toBeInTheDocument();
    expect(screen.getByText("Standing")).toBeInTheDocument();
  });
  it("PeatstackReekRow says Capped or Uncapped", () => {
    const { rerender } = render(<PeatstackReekRow reek="Reek at the gable end" capped />);
    expect(screen.getByText("Reek at the gable end")).toBeInTheDocument();
    expect(screen.getByText("Capped")).toBeInTheDocument();
    rerender(<PeatstackReekRow reek="Reek by the track" capped={false} />);
    expect(screen.getByText("Reek by the track")).toBeInTheDocument();
    expect(screen.getByText("Uncapped")).toBeInTheDocument();
  });
  it("PeatstackTarpRow says Tied or Loose", () => {
    const { rerender } = render(<PeatstackTarpRow tarp="Tarp over the small reek" tied />);
    expect(screen.getByText("Tarp over the small reek")).toBeInTheDocument();
    expect(screen.getByText("Tied")).toBeInTheDocument();
    rerender(<PeatstackTarpRow tarp="Tarp over the footing" tied={false} />);
    expect(screen.getByText("Tarp over the footing")).toBeInTheDocument();
    expect(screen.getByText("Loose")).toBeInTheDocument();
  });
  it("PeatstackCreelRow says Sound or Frayed", () => {
    const { rerender } = render(<PeatstackCreelRow creel="Creel on the shed floor" sound />);
    expect(screen.getByText("Creel on the shed floor")).toBeInTheDocument();
    expect(screen.getByText("Sound")).toBeInTheDocument();
    rerender(<PeatstackCreelRow creel="Creel by the door" sound={false} />);
    expect(screen.getByText("Creel by the door")).toBeInTheDocument();
    expect(screen.getByText("Frayed")).toBeInTheDocument();
  });
  it("PeatstackTurfForkRow says Clean or Clogged", () => {
    const { rerender } = render(<PeatstackTurfForkRow fork="Fork on the tool rail" clean />);
    expect(screen.getByText("Fork on the tool rail")).toBeInTheDocument();
    expect(screen.getByText("Clean")).toBeInTheDocument();
    rerender(<PeatstackTurfForkRow fork="Fork by the windrow" clean={false} />);
    expect(screen.getByText("Fork by the windrow")).toBeInTheDocument();
    expect(screen.getByText("Clogged")).toBeInTheDocument();
  });
  it("PeatstackSedgeRow says Dry or Green", () => {
    const { rerender } = render(<PeatstackSedgeRow sedge="Sedge on the loft" dry />);
    expect(screen.getByText("Sedge on the loft")).toBeInTheDocument();
    expect(screen.getByText("Dry")).toBeInTheDocument();
    rerender(<PeatstackSedgeRow sedge="Sedge by the reek" dry={false} />);
    expect(screen.getByText("Sedge by the reek")).toBeInTheDocument();
    expect(screen.getByText("Green")).toBeInTheDocument();
  });
  it("PeatstackHurdleRow says Braced or Shaky", () => {
    const { rerender } = render(<PeatstackHurdleRow hurdle="Hurdle by the south wall" braced />);
    expect(screen.getByText("Hurdle by the south wall")).toBeInTheDocument();
    expect(screen.getByText("Braced")).toBeInTheDocument();
    rerender(<PeatstackHurdleRow hurdle="Hurdle by the north wall" braced={false} />);
    expect(screen.getByText("Hurdle by the north wall")).toBeInTheDocument();
    expect(screen.getByText("Shaky")).toBeInTheDocument();
  });
  it("PeatstackBillhookRow says Honed or Dull", () => {
    const { rerender } = render(<PeatstackBillhookRow billhook="Billhook on the sedge pile" honed />);
    expect(screen.getByText("Billhook on the sedge pile")).toBeInTheDocument();
    expect(screen.getByText("Honed")).toBeInTheDocument();
    rerender(<PeatstackBillhookRow billhook="Billhook by the shed door" honed={false} />);
    expect(screen.getByText("Billhook by the shed door")).toBeInTheDocument();
    expect(screen.getByText("Dull")).toBeInTheDocument();
  });
  it("PeatstackBesomRow says Tight or Shedding", () => {
    const { rerender } = render(<PeatstackBesomRow besom="Besom by the doorstep" tight />);
    expect(screen.getByText("Besom by the doorstep")).toBeInTheDocument();
    expect(screen.getByText("Tight")).toBeInTheDocument();
    rerender(<PeatstackBesomRow besom="Besom on the loft" tight={false} />);
    expect(screen.getByText("Besom on the loft")).toBeInTheDocument();
    expect(screen.getByText("Shedding")).toBeInTheDocument();
  });
});
