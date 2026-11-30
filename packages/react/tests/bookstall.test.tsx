import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { BookstallPricePencilRow, BookstallBargainBoxRow, BookstallBuyInPileRow, BookstallDustJacketRow, BookstallWantedListRow, BookstallPostalParcelRow, BookstallDoorBellRow, BookstallShelfSignRow, BookstallCardReaderRow, BookstallCashFloatRow, BookstallStepLadderRow, BookstallBrownPaperRow } from "../src";

describe("bookstall rows", () => {
  it("BookstallPricePencilRow says Pencilled or Not pencilled", () => {
    const { rerender } = render(<BookstallPricePencilRow pencil="Prices in the poetry tray" pencilled />);
    expect(screen.getByText("Prices in the poetry tray")).toBeInTheDocument();
    expect(screen.getByText("Pencilled")).toBeInTheDocument();
    rerender(<BookstallPricePencilRow pencil="Prices in the travel tray" pencilled={false} />);
    expect(screen.getByText("Prices in the travel tray")).toBeInTheDocument();
    expect(screen.getByText("Not pencilled")).toBeInTheDocument();
  });
  it("BookstallBargainBoxRow says Out or In", () => {
    const { rerender } = render(<BookstallBargainBoxRow trolley="Box by the front door" out />);
    expect(screen.getByText("Box by the front door")).toBeInTheDocument();
    expect(screen.getByText("Out")).toBeInTheDocument();
    rerender(<BookstallBargainBoxRow trolley="Box by the side window" out={false} />);
    expect(screen.getByText("Box by the side window")).toBeInTheDocument();
    expect(screen.getByText("In")).toBeInTheDocument();
  });
  it("BookstallBuyInPileRow says Sorted or Not sorted", () => {
    const { rerender } = render(<BookstallBuyInPileRow pile="Pile from Saturday" sorted />);
    expect(screen.getByText("Pile from Saturday")).toBeInTheDocument();
    expect(screen.getByText("Sorted")).toBeInTheDocument();
    rerender(<BookstallBuyInPileRow pile="Pile from Monday" sorted={false} />);
    expect(screen.getByText("Pile from Monday")).toBeInTheDocument();
    expect(screen.getByText("Not sorted")).toBeInTheDocument();
  });
  it("BookstallDustJacketRow says Covered or Not covered", () => {
    const { rerender } = render(<BookstallDustJacketRow jackets="Jackets on the first editions" covered />);
    expect(screen.getByText("Jackets on the first editions")).toBeInTheDocument();
    expect(screen.getByText("Covered")).toBeInTheDocument();
    rerender(<BookstallDustJacketRow jackets="Jackets on the cookery shelf" covered={false} />);
    expect(screen.getByText("Jackets on the cookery shelf")).toBeInTheDocument();
    expect(screen.getByText("Not covered")).toBeInTheDocument();
  });
  it("BookstallWantedListRow says Checked or Not checked", () => {
    const { rerender } = render(<BookstallWantedListRow wanted="List for the regulars" checked />);
    expect(screen.getByText("List for the regulars")).toBeInTheDocument();
    expect(screen.getByText("Checked")).toBeInTheDocument();
    rerender(<BookstallWantedListRow wanted="List for the mail orders" checked={false} />);
    expect(screen.getByText("List for the mail orders")).toBeInTheDocument();
    expect(screen.getByText("Not checked")).toBeInTheDocument();
  });
  it("BookstallPostalParcelRow says Packed or Not packed", () => {
    const { rerender } = render(<BookstallPostalParcelRow parcel="Parcel for order 218" packed />);
    expect(screen.getByText("Parcel for order 218")).toBeInTheDocument();
    expect(screen.getByText("Packed")).toBeInTheDocument();
    rerender(<BookstallPostalParcelRow parcel="Parcel for order 219" packed={false} />);
    expect(screen.getByText("Parcel for order 219")).toBeInTheDocument();
    expect(screen.getByText("Not packed")).toBeInTheDocument();
  });
  it("BookstallDoorBellRow says Working or Faulty", () => {
    const { rerender } = render(<BookstallDoorBellRow bell="Bell on the front door" working />);
    expect(screen.getByText("Bell on the front door")).toBeInTheDocument();
    expect(screen.getByText("Working")).toBeInTheDocument();
    rerender(<BookstallDoorBellRow bell="Bell on the yard door" working={false} />);
    expect(screen.getByText("Bell on the yard door")).toBeInTheDocument();
    expect(screen.getByText("Faulty")).toBeInTheDocument();
  });
  it("BookstallShelfSignRow says Placed or Missing", () => {
    const { rerender } = render(<BookstallShelfSignRow sign="Sign for the history wall" placed />);
    expect(screen.getByText("Sign for the history wall")).toBeInTheDocument();
    expect(screen.getByText("Placed")).toBeInTheDocument();
    rerender(<BookstallShelfSignRow sign="Sign for the crime wall" placed={false} />);
    expect(screen.getByText("Sign for the crime wall")).toBeInTheDocument();
    expect(screen.getByText("Missing")).toBeInTheDocument();
  });
  it("BookstallCardReaderRow says Charged or Flat", () => {
    const { rerender } = render(<BookstallCardReaderRow reader="Reader at the till" charged />);
    expect(screen.getByText("Reader at the till")).toBeInTheDocument();
    expect(screen.getByText("Charged")).toBeInTheDocument();
    rerender(<BookstallCardReaderRow reader="Reader for the market stall" charged={false} />);
    expect(screen.getByText("Reader for the market stall")).toBeInTheDocument();
    expect(screen.getByText("Flat")).toBeInTheDocument();
  });
  it("BookstallCashFloatRow says Counted or Not counted", () => {
    const { rerender } = render(<BookstallCashFloatRow cash="Float in the tin" counted />);
    expect(screen.getByText("Float in the tin")).toBeInTheDocument();
    expect(screen.getByText("Counted")).toBeInTheDocument();
    rerender(<BookstallCashFloatRow cash="Float in the safe" counted={false} />);
    expect(screen.getByText("Float in the safe")).toBeInTheDocument();
    expect(screen.getByText("Not counted")).toBeInTheDocument();
  });
  it("BookstallStepLadderRow says Stored or Out", () => {
    const { rerender } = render(<BookstallStepLadderRow ladder="Ladder for the top shelf" stored />);
    expect(screen.getByText("Ladder for the top shelf")).toBeInTheDocument();
    expect(screen.getByText("Stored")).toBeInTheDocument();
    rerender(<BookstallStepLadderRow ladder="Ladder for the back room" stored={false} />);
    expect(screen.getByText("Ladder for the back room")).toBeInTheDocument();
    expect(screen.getByText("Out")).toBeInTheDocument();
  });
  it("BookstallBrownPaperRow says Stocked or Short", () => {
    const { rerender } = render(<BookstallBrownPaperRow paper="Paper roll by the till" stocked />);
    expect(screen.getByText("Paper roll by the till")).toBeInTheDocument();
    expect(screen.getByText("Stocked")).toBeInTheDocument();
    rerender(<BookstallBrownPaperRow paper="Paper roll in the stockroom" stocked={false} />);
    expect(screen.getByText("Paper roll in the stockroom")).toBeInTheDocument();
    expect(screen.getByText("Short")).toBeInTheDocument();
  });
});
