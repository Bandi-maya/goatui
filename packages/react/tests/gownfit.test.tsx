import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { GownfitSilhouetteRow, GownfitNecklineRow, GownfitBustleRow, GownfitTrainRow, GownfitSleeveRow, GownfitUnderlayerRow, GownfitShoeHeightRow, GownfitLacingRow, GownfitBeadingRow, GownfitRoomSlotRow, GownfitPhotoRuleRow, GownfitStoreTagRow } from "../src";

describe("gownfit rows", () => {
  it("GownfitSilhouetteRow says Tried or Not tried", () => {
    const { rerender } = render(<GownfitSilhouetteRow silhouette="A-line" tried />);
    expect(screen.getByText("A-line")).toBeInTheDocument();
    expect(screen.getByText("Tried")).toBeInTheDocument();
    rerender(<GownfitSilhouetteRow silhouette="Mermaid" tried={false} />);
    expect(screen.getByText("Mermaid")).toBeInTheDocument();
    expect(screen.getByText("Not tried")).toBeInTheDocument();
  });
  it("GownfitNecklineRow says Chosen or Not chosen", () => {
    const { rerender } = render(<GownfitNecklineRow neckline="Sweetheart neckline" chosen />);
    expect(screen.getByText("Sweetheart neckline")).toBeInTheDocument();
    expect(screen.getByText("Chosen")).toBeInTheDocument();
    rerender(<GownfitNecklineRow neckline="Square neckline" chosen={false} />);
    expect(screen.getByText("Square neckline")).toBeInTheDocument();
    expect(screen.getByText("Not chosen")).toBeInTheDocument();
  });
  it("GownfitBustleRow says Practised or Not practised", () => {
    const { rerender } = render(<GownfitBustleRow bustle="French bustle" practised />);
    expect(screen.getByText("French bustle")).toBeInTheDocument();
    expect(screen.getByText("Practised")).toBeInTheDocument();
    rerender(<GownfitBustleRow bustle="Over bustle" practised={false} />);
    expect(screen.getByText("Over bustle")).toBeInTheDocument();
    expect(screen.getByText("Not practised")).toBeInTheDocument();
  });
  it("GownfitTrainRow says Checked or Not checked", () => {
    const { rerender } = render(<GownfitTrainRow train="Chapel train" checked />);
    expect(screen.getByText("Chapel train")).toBeInTheDocument();
    expect(screen.getByText("Checked")).toBeInTheDocument();
    rerender(<GownfitTrainRow train="Sweep train" checked={false} />);
    expect(screen.getByText("Sweep train")).toBeInTheDocument();
    expect(screen.getByText("Not checked")).toBeInTheDocument();
  });
  it("GownfitSleeveRow says Adjusted or Not adjusted", () => {
    const { rerender } = render(<GownfitSleeveRow sleeve="Cap sleeve" adjusted />);
    expect(screen.getByText("Cap sleeve")).toBeInTheDocument();
    expect(screen.getByText("Adjusted")).toBeInTheDocument();
    rerender(<GownfitSleeveRow sleeve="Long sleeve" adjusted={false} />);
    expect(screen.getByText("Long sleeve")).toBeInTheDocument();
    expect(screen.getByText("Not adjusted")).toBeInTheDocument();
  });
  it("GownfitUnderlayerRow says Fitted or Not fitted", () => {
    const { rerender } = render(<GownfitUnderlayerRow underlayer="Petticoat" fitted />);
    expect(screen.getByText("Petticoat")).toBeInTheDocument();
    expect(screen.getByText("Fitted")).toBeInTheDocument();
    rerender(<GownfitUnderlayerRow underlayer="Slip" fitted={false} />);
    expect(screen.getByText("Slip")).toBeInTheDocument();
    expect(screen.getByText("Not fitted")).toBeInTheDocument();
  });
  it("GownfitShoeHeightRow says Brought or Not brought", () => {
    const { rerender } = render(<GownfitShoeHeightRow shoes="Heel 3 in" brought />);
    expect(screen.getByText("Heel 3 in")).toBeInTheDocument();
    expect(screen.getByText("Brought")).toBeInTheDocument();
    rerender(<GownfitShoeHeightRow shoes="Flats" brought={false} />);
    expect(screen.getByText("Flats")).toBeInTheDocument();
    expect(screen.getByText("Not brought")).toBeInTheDocument();
  });
  it("GownfitLacingRow says Laced or Not laced", () => {
    const { rerender } = render(<GownfitLacingRow lacing="Corset back" laced />);
    expect(screen.getByText("Corset back")).toBeInTheDocument();
    expect(screen.getByText("Laced")).toBeInTheDocument();
    rerender(<GownfitLacingRow lacing="Zip back" laced={false} />);
    expect(screen.getByText("Zip back")).toBeInTheDocument();
    expect(screen.getByText("Not laced")).toBeInTheDocument();
  });
  it("GownfitBeadingRow says Secure or Loose", () => {
    const { rerender } = render(<GownfitBeadingRow beading="Bodice beads" secure />);
    expect(screen.getByText("Bodice beads")).toBeInTheDocument();
    expect(screen.getByText("Secure")).toBeInTheDocument();
    rerender(<GownfitBeadingRow beading="Hem beads" secure={false} />);
    expect(screen.getByText("Hem beads")).toBeInTheDocument();
    expect(screen.getByText("Loose")).toBeInTheDocument();
  });
  it("GownfitRoomSlotRow says Booked or Not booked", () => {
    const { rerender } = render(<GownfitRoomSlotRow room="Room 2, 11:00" booked />);
    expect(screen.getByText("Room 2, 11:00")).toBeInTheDocument();
    expect(screen.getByText("Booked")).toBeInTheDocument();
    rerender(<GownfitRoomSlotRow room="Room 1, 15:30" booked={false} />);
    expect(screen.getByText("Room 1, 15:30")).toBeInTheDocument();
    expect(screen.getByText("Not booked")).toBeInTheDocument();
  });
  it("GownfitPhotoRuleRow says Allowed or Not allowed", () => {
    const { rerender } = render(<GownfitPhotoRuleRow photo="Photo of back detail" allowed />);
    expect(screen.getByText("Photo of back detail")).toBeInTheDocument();
    expect(screen.getByText("Allowed")).toBeInTheDocument();
    rerender(<GownfitPhotoRuleRow photo="Full length photo" allowed={false} />);
    expect(screen.getByText("Full length photo")).toBeInTheDocument();
    expect(screen.getByText("Not allowed")).toBeInTheDocument();
  });
  it("GownfitStoreTagRow says Tagged or Not tagged", () => {
    const { rerender } = render(<GownfitStoreTagRow tag="Gown 118" tagged />);
    expect(screen.getByText("Gown 118")).toBeInTheDocument();
    expect(screen.getByText("Tagged")).toBeInTheDocument();
    rerender(<GownfitStoreTagRow tag="Gown 119" tagged={false} />);
    expect(screen.getByText("Gown 119")).toBeInTheDocument();
    expect(screen.getByText("Not tagged")).toBeInTheDocument();
  });
});
