import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { YogastudioMatRackRow, YogastudioBlockStackRow, YogastudioStrapBasketRow, YogastudioBolsterWashRow, YogastudioIncenseRow, YogastudioShoeShelfRow, YogastudioSingingBowlRow, YogastudioMirrorWipeRow, YogastudioWindowVentRow, YogastudioHerbalTeaRow, YogastudioTimerClockRow, YogastudioLightDimmerRow } from "../src";

describe("yogastudio rows", () => {
  it("YogastudioMatRackRow says Stacked or Not stacked", () => {
    const { rerender } = render(<YogastudioMatRackRow mats="Mats from the evening class" stacked />);
    expect(screen.getByText("Mats from the evening class")).toBeInTheDocument();
    expect(screen.getByText("Stacked")).toBeInTheDocument();
    rerender(<YogastudioMatRackRow mats="Mats from the morning class" stacked={false} />);
    expect(screen.getByText("Mats from the morning class")).toBeInTheDocument();
    expect(screen.getByText("Not stacked")).toBeInTheDocument();
  });
  it("YogastudioBlockStackRow says Counted or Not counted", () => {
    const { rerender } = render(<YogastudioBlockStackRow blocks="Blocks in the main room" counted />);
    expect(screen.getByText("Blocks in the main room")).toBeInTheDocument();
    expect(screen.getByText("Counted")).toBeInTheDocument();
    rerender(<YogastudioBlockStackRow blocks="Blocks in the small room" counted={false} />);
    expect(screen.getByText("Blocks in the small room")).toBeInTheDocument();
    expect(screen.getByText("Not counted")).toBeInTheDocument();
  });
  it("YogastudioStrapBasketRow says Tidied or Not tidied", () => {
    const { rerender } = render(<YogastudioStrapBasketRow straps="Straps by the window" tidied />);
    expect(screen.getByText("Straps by the window")).toBeInTheDocument();
    expect(screen.getByText("Tidied")).toBeInTheDocument();
    rerender(<YogastudioStrapBasketRow straps="Straps by the door" tidied={false} />);
    expect(screen.getByText("Straps by the door")).toBeInTheDocument();
    expect(screen.getByText("Not tidied")).toBeInTheDocument();
  });
  it("YogastudioBolsterWashRow says Washed or Not washed", () => {
    const { rerender } = render(<YogastudioBolsterWashRow bolsters="Covers from Tuesday" washed />);
    expect(screen.getByText("Covers from Tuesday")).toBeInTheDocument();
    expect(screen.getByText("Washed")).toBeInTheDocument();
    rerender(<YogastudioBolsterWashRow bolsters="Covers from Thursday" washed={false} />);
    expect(screen.getByText("Covers from Thursday")).toBeInTheDocument();
    expect(screen.getByText("Not washed")).toBeInTheDocument();
  });
  it("YogastudioIncenseRow says Lit or Unlit", () => {
    const { rerender } = render(<YogastudioIncenseRow incense="Stick in the lobby" lit />);
    expect(screen.getByText("Stick in the lobby")).toBeInTheDocument();
    expect(screen.getByText("Lit")).toBeInTheDocument();
    rerender(<YogastudioIncenseRow incense="Stick in the main room" lit={false} />);
    expect(screen.getByText("Stick in the main room")).toBeInTheDocument();
    expect(screen.getByText("Unlit")).toBeInTheDocument();
  });
  it("YogastudioShoeShelfRow says Cleared or Not cleared", () => {
    const { rerender } = render(<YogastudioShoeShelfRow shoes="Shelf by the entrance" cleared />);
    expect(screen.getByText("Shelf by the entrance")).toBeInTheDocument();
    expect(screen.getByText("Cleared")).toBeInTheDocument();
    rerender(<YogastudioShoeShelfRow shoes="Shelf by the stairs" cleared={false} />);
    expect(screen.getByText("Shelf by the stairs")).toBeInTheDocument();
    expect(screen.getByText("Not cleared")).toBeInTheDocument();
  });
  it("YogastudioSingingBowlRow says Tuned or Not tuned", () => {
    const { rerender } = render(<YogastudioSingingBowlRow bowl="Bowl for the evening class" tuned />);
    expect(screen.getByText("Bowl for the evening class")).toBeInTheDocument();
    expect(screen.getByText("Tuned")).toBeInTheDocument();
    rerender(<YogastudioSingingBowlRow bowl="Bowl for the morning class" tuned={false} />);
    expect(screen.getByText("Bowl for the morning class")).toBeInTheDocument();
    expect(screen.getByText("Not tuned")).toBeInTheDocument();
  });
  it("YogastudioMirrorWipeRow says Wiped or Not wiped", () => {
    const { rerender } = render(<YogastudioMirrorWipeRow mirror="Mirror in the main room" wiped />);
    expect(screen.getByText("Mirror in the main room")).toBeInTheDocument();
    expect(screen.getByText("Wiped")).toBeInTheDocument();
    rerender(<YogastudioMirrorWipeRow mirror="Mirror in the changing room" wiped={false} />);
    expect(screen.getByText("Mirror in the changing room")).toBeInTheDocument();
    expect(screen.getByText("Not wiped")).toBeInTheDocument();
  });
  it("YogastudioWindowVentRow says Open or Closed", () => {
    const { rerender } = render(<YogastudioWindowVentRow window="Vent on the south wall" open />);
    expect(screen.getByText("Vent on the south wall")).toBeInTheDocument();
    expect(screen.getByText("Open")).toBeInTheDocument();
    rerender(<YogastudioWindowVentRow window="Vent on the north wall" open={false} />);
    expect(screen.getByText("Vent on the north wall")).toBeInTheDocument();
    expect(screen.getByText("Closed")).toBeInTheDocument();
  });
  it("YogastudioHerbalTeaRow says Brewed or Not brewed", () => {
    const { rerender } = render(<YogastudioHerbalTeaRow tea="Pot of chamomile" brewed />);
    expect(screen.getByText("Pot of chamomile")).toBeInTheDocument();
    expect(screen.getByText("Brewed")).toBeInTheDocument();
    rerender(<YogastudioHerbalTeaRow tea="Pot of peppermint" brewed={false} />);
    expect(screen.getByText("Pot of peppermint")).toBeInTheDocument();
    expect(screen.getByText("Not brewed")).toBeInTheDocument();
  });
  it("YogastudioTimerClockRow says Set or Not set", () => {
    const { rerender } = render(<YogastudioTimerClockRow timer="Timer for the 60 minute class" set />);
    expect(screen.getByText("Timer for the 60 minute class")).toBeInTheDocument();
    expect(screen.getByText("Set")).toBeInTheDocument();
    rerender(<YogastudioTimerClockRow timer="Timer for the 90 minute class" set={false} />);
    expect(screen.getByText("Timer for the 90 minute class")).toBeInTheDocument();
    expect(screen.getByText("Not set")).toBeInTheDocument();
  });
  it("YogastudioLightDimmerRow says Dimmed or Bright", () => {
    const { rerender } = render(<YogastudioLightDimmerRow lights="Lights in the main room" dimmed />);
    expect(screen.getByText("Lights in the main room")).toBeInTheDocument();
    expect(screen.getByText("Dimmed")).toBeInTheDocument();
    rerender(<YogastudioLightDimmerRow lights="Lights in the lobby" dimmed={false} />);
    expect(screen.getByText("Lights in the lobby")).toBeInTheDocument();
    expect(screen.getByText("Bright")).toBeInTheDocument();
  });
});
