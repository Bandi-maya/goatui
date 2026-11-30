import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { PressStainNoteRow, PressPocketCheckRow, PressButtonRepairRow, PressHemAlterationRow, PressExpressServiceRow, PressHangerReturnRow, PressPlasticCoverRow, PressFabricTypeRow, PressItemCountRow, PressSteamFinishRow, PressSpotCleanRow, PressGarmentBagRow } from "../src";

describe("press rows", () => {
  it("PressStainNoteRow says Treated or Not treated", () => {
    const { rerender } = render(<PressStainNoteRow stain="Wine, left sleeve" treated />);
    expect(screen.getByText("Wine, left sleeve")).toBeInTheDocument();
    expect(screen.getByText("Treated")).toBeInTheDocument();
    rerender(<PressStainNoteRow stain="Ink, pocket" treated={false} />);
    expect(screen.getByText("Ink, pocket")).toBeInTheDocument();
    expect(screen.getByText("Not treated")).toBeInTheDocument();
  });
  it("PressPocketCheckRow says Emptied or Not emptied", () => {
    const { rerender } = render(<PressPocketCheckRow garment="Navy jacket" emptied />);
    expect(screen.getByText("Navy jacket")).toBeInTheDocument();
    expect(screen.getByText("Emptied")).toBeInTheDocument();
    rerender(<PressPocketCheckRow garment="Grey coat" emptied={false} />);
    expect(screen.getByText("Grey coat")).toBeInTheDocument();
    expect(screen.getByText("Not emptied")).toBeInTheDocument();
  });
  it("PressButtonRepairRow says Replaced or Not replaced", () => {
    const { rerender } = render(<PressButtonRepairRow button="Top button" replaced />);
    expect(screen.getByText("Top button")).toBeInTheDocument();
    expect(screen.getByText("Replaced")).toBeInTheDocument();
    rerender(<PressButtonRepairRow button="Cuff button" replaced={false} />);
    expect(screen.getByText("Cuff button")).toBeInTheDocument();
    expect(screen.getByText("Not replaced")).toBeInTheDocument();
  });
  it("PressHemAlterationRow says Hemmed or Not hemmed", () => {
    const { rerender } = render(<PressHemAlterationRow hem="Trousers, 2 cm up" hemmed />);
    expect(screen.getByText("Trousers, 2 cm up")).toBeInTheDocument();
    expect(screen.getByText("Hemmed")).toBeInTheDocument();
    rerender(<PressHemAlterationRow hem="Skirt, 4 cm up" hemmed={false} />);
    expect(screen.getByText("Skirt, 4 cm up")).toBeInTheDocument();
    expect(screen.getByText("Not hemmed")).toBeInTheDocument();
  });
  it("PressExpressServiceRow says Express or Standard", () => {
    const { rerender } = render(<PressExpressServiceRow service="Same day" express />);
    expect(screen.getByText("Same day")).toBeInTheDocument();
    expect(screen.getByText("Express")).toBeInTheDocument();
    rerender(<PressExpressServiceRow service="Three days" express={false} />);
    expect(screen.getByText("Three days")).toBeInTheDocument();
    expect(screen.getByText("Standard")).toBeInTheDocument();
  });
  it("PressHangerReturnRow says Returned or Not returned", () => {
    const { rerender } = render(<PressHangerReturnRow hangers="6 hangers" returned />);
    expect(screen.getByText("6 hangers")).toBeInTheDocument();
    expect(screen.getByText("Returned")).toBeInTheDocument();
    rerender(<PressHangerReturnRow hangers="4 hangers" returned={false} />);
    expect(screen.getByText("4 hangers")).toBeInTheDocument();
    expect(screen.getByText("Not returned")).toBeInTheDocument();
  });
  it("PressPlasticCoverRow says Covered or Not covered", () => {
    const { rerender } = render(<PressPlasticCoverRow cover="Suit cover" covered />);
    expect(screen.getByText("Suit cover")).toBeInTheDocument();
    expect(screen.getByText("Covered")).toBeInTheDocument();
    rerender(<PressPlasticCoverRow cover="Dress cover" covered={false} />);
    expect(screen.getByText("Dress cover")).toBeInTheDocument();
    expect(screen.getByText("Not covered")).toBeInTheDocument();
  });
  it("PressFabricTypeRow says Tested or Not tested", () => {
    const { rerender } = render(<PressFabricTypeRow fabric="Wool blend" tested />);
    expect(screen.getByText("Wool blend")).toBeInTheDocument();
    expect(screen.getByText("Tested")).toBeInTheDocument();
    rerender(<PressFabricTypeRow fabric="Silk" tested={false} />);
    expect(screen.getByText("Silk")).toBeInTheDocument();
    expect(screen.getByText("Not tested")).toBeInTheDocument();
  });
  it("PressItemCountRow says Counted or Not counted", () => {
    const { rerender } = render(<PressItemCountRow items="5 items" counted />);
    expect(screen.getByText("5 items")).toBeInTheDocument();
    expect(screen.getByText("Counted")).toBeInTheDocument();
    rerender(<PressItemCountRow items="8 items" counted={false} />);
    expect(screen.getByText("8 items")).toBeInTheDocument();
    expect(screen.getByText("Not counted")).toBeInTheDocument();
  });
  it("PressSteamFinishRow says Steamed or Not steamed", () => {
    const { rerender } = render(<PressSteamFinishRow finish="Soft crease" steamed />);
    expect(screen.getByText("Soft crease")).toBeInTheDocument();
    expect(screen.getByText("Steamed")).toBeInTheDocument();
    rerender(<PressSteamFinishRow finish="Sharp crease" steamed={false} />);
    expect(screen.getByText("Sharp crease")).toBeInTheDocument();
    expect(screen.getByText("Not steamed")).toBeInTheDocument();
  });
  it("PressSpotCleanRow says Cleaned or Not cleaned", () => {
    const { rerender } = render(<PressSpotCleanRow spot="Collar" cleaned />);
    expect(screen.getByText("Collar")).toBeInTheDocument();
    expect(screen.getByText("Cleaned")).toBeInTheDocument();
    rerender(<PressSpotCleanRow spot="Hem edge" cleaned={false} />);
    expect(screen.getByText("Hem edge")).toBeInTheDocument();
    expect(screen.getByText("Not cleaned")).toBeInTheDocument();
  });
  it("PressGarmentBagRow says Bagged or Not bagged", () => {
    const { rerender } = render(<PressGarmentBagRow bag="Bag 2 of 3" bagged />);
    expect(screen.getByText("Bag 2 of 3")).toBeInTheDocument();
    expect(screen.getByText("Bagged")).toBeInTheDocument();
    rerender(<PressGarmentBagRow bag="Bag 3 of 3" bagged={false} />);
    expect(screen.getByText("Bag 3 of 3")).toBeInTheDocument();
    expect(screen.getByText("Not bagged")).toBeInTheDocument();
  });
});
