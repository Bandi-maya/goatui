import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { RugdeskFringeRow, RugdeskPileDirectionRow, RugdeskDustBeatRow, RugdeskWashBayRow, RugdeskMothCheckRow, RugdeskDyeTestRow, RugdeskEdgeWhipRow, RugdeskUnderlayRow, RugdeskRollWrapRow, RugdeskTagSewnRow, RugdeskHangerPoleRow, RugdeskDeliveryRugRow } from "../src";

describe("rugdesk rows", () => {
  it("RugdeskFringeRow says Combed or Not combed", () => {
    const { rerender } = render(<RugdeskFringeRow fringe="Fringe on the red runner" combed />);
    expect(screen.getByText("Fringe on the red runner")).toBeInTheDocument();
    expect(screen.getByText("Combed")).toBeInTheDocument();
    rerender(<RugdeskFringeRow fringe="Fringe on the wool rug" combed={false} />);
    expect(screen.getByText("Fringe on the wool rug")).toBeInTheDocument();
    expect(screen.getByText("Not combed")).toBeInTheDocument();
  });
  it("RugdeskPileDirectionRow says Marked or Not marked", () => {
    const { rerender } = render(<RugdeskPileDirectionRow pile="Arrow on the hall runner" marked />);
    expect(screen.getByText("Arrow on the hall runner")).toBeInTheDocument();
    expect(screen.getByText("Marked")).toBeInTheDocument();
    rerender(<RugdeskPileDirectionRow pile="Arrow on the round rug" marked={false} />);
    expect(screen.getByText("Arrow on the round rug")).toBeInTheDocument();
    expect(screen.getByText("Not marked")).toBeInTheDocument();
  });
  it("RugdeskDustBeatRow says Beaten or Not beaten", () => {
    const { rerender } = render(<RugdeskDustBeatRow dust="Beating for the large rug" beaten />);
    expect(screen.getByText("Beating for the large rug")).toBeInTheDocument();
    expect(screen.getByText("Beaten")).toBeInTheDocument();
    rerender(<RugdeskDustBeatRow dust="Beating for the small rug" beaten={false} />);
    expect(screen.getByText("Beating for the small rug")).toBeInTheDocument();
    expect(screen.getByText("Not beaten")).toBeInTheDocument();
  });
  it("RugdeskWashBayRow says Booked or Free", () => {
    const { rerender } = render(<RugdeskWashBayRow bay="Bay one on Tuesday" booked />);
    expect(screen.getByText("Bay one on Tuesday")).toBeInTheDocument();
    expect(screen.getByText("Booked")).toBeInTheDocument();
    rerender(<RugdeskWashBayRow bay="Bay two on Wednesday" booked={false} />);
    expect(screen.getByText("Bay two on Wednesday")).toBeInTheDocument();
    expect(screen.getByText("Free")).toBeInTheDocument();
  });
  it("RugdeskMothCheckRow says Clear or Found", () => {
    const { rerender } = render(<RugdeskMothCheckRow moth="Check on the blue kilim" clear />);
    expect(screen.getByText("Check on the blue kilim")).toBeInTheDocument();
    expect(screen.getByText("Clear")).toBeInTheDocument();
    rerender(<RugdeskMothCheckRow moth="Check on the silk rug" clear={false} />);
    expect(screen.getByText("Check on the silk rug")).toBeInTheDocument();
    expect(screen.getByText("Found")).toBeInTheDocument();
  });
  it("RugdeskDyeTestRow says Fast or Bleeds", () => {
    const { rerender } = render(<RugdeskDyeTestRow dye="Test on the crimson edge" fast />);
    expect(screen.getByText("Test on the crimson edge")).toBeInTheDocument();
    expect(screen.getByText("Fast")).toBeInTheDocument();
    rerender(<RugdeskDyeTestRow dye="Test on the green border" fast={false} />);
    expect(screen.getByText("Test on the green border")).toBeInTheDocument();
    expect(screen.getByText("Bleeds")).toBeInTheDocument();
  });
  it("RugdeskEdgeWhipRow says Whipped or Not whipped", () => {
    const { rerender } = render(<RugdeskEdgeWhipRow edge="Edge on the long runner" whipped />);
    expect(screen.getByText("Edge on the long runner")).toBeInTheDocument();
    expect(screen.getByText("Whipped")).toBeInTheDocument();
    rerender(<RugdeskEdgeWhipRow edge="Edge on the stair rug" whipped={false} />);
    expect(screen.getByText("Edge on the stair rug")).toBeInTheDocument();
    expect(screen.getByText("Not whipped")).toBeInTheDocument();
  });
  it("RugdeskUnderlayRow says Cut or Not cut", () => {
    const { rerender } = render(<RugdeskUnderlayRow underlay="Underlay for the lounge" cut />);
    expect(screen.getByText("Underlay for the lounge")).toBeInTheDocument();
    expect(screen.getByText("Cut")).toBeInTheDocument();
    rerender(<RugdeskUnderlayRow underlay="Underlay for the landing" cut={false} />);
    expect(screen.getByText("Underlay for the landing")).toBeInTheDocument();
    expect(screen.getByText("Not cut")).toBeInTheDocument();
  });
  it("RugdeskRollWrapRow says Wrapped or Open", () => {
    const { rerender } = render(<RugdeskRollWrapRow wrap="Wrap for the tribal rug" wrapped />);
    expect(screen.getByText("Wrap for the tribal rug")).toBeInTheDocument();
    expect(screen.getByText("Wrapped")).toBeInTheDocument();
    rerender(<RugdeskRollWrapRow wrap="Wrap for the jute rug" wrapped={false} />);
    expect(screen.getByText("Wrap for the jute rug")).toBeInTheDocument();
    expect(screen.getByText("Open")).toBeInTheDocument();
  });
  it("RugdeskTagSewnRow says Sewn or Not sewn", () => {
    const { rerender } = render(<RugdeskTagSewnRow tag="Tag on the corner of rug 31" sewn />);
    expect(screen.getByText("Tag on the corner of rug 31")).toBeInTheDocument();
    expect(screen.getByText("Sewn")).toBeInTheDocument();
    rerender(<RugdeskTagSewnRow tag="Tag on the corner of rug 32" sewn={false} />);
    expect(screen.getByText("Tag on the corner of rug 32")).toBeInTheDocument();
    expect(screen.getByText("Not sewn")).toBeInTheDocument();
  });
  it("RugdeskHangerPoleRow says Hung or Down", () => {
    const { rerender } = render(<RugdeskHangerPoleRow pole="Pole in the drying loft" hung />);
    expect(screen.getByText("Pole in the drying loft")).toBeInTheDocument();
    expect(screen.getByText("Hung")).toBeInTheDocument();
    rerender(<RugdeskHangerPoleRow pole="Pole by the back door" hung={false} />);
    expect(screen.getByText("Pole by the back door")).toBeInTheDocument();
    expect(screen.getByText("Down")).toBeInTheDocument();
  });
  it("RugdeskDeliveryRugRow says Loaded or Not loaded", () => {
    const { rerender } = render(<RugdeskDeliveryRugRow van="Van for the morning round" loaded />);
    expect(screen.getByText("Van for the morning round")).toBeInTheDocument();
    expect(screen.getByText("Loaded")).toBeInTheDocument();
    rerender(<RugdeskDeliveryRugRow van="Van for the afternoon round" loaded={false} />);
    expect(screen.getByText("Van for the afternoon round")).toBeInTheDocument();
    expect(screen.getByText("Not loaded")).toBeInTheDocument();
  });
});
