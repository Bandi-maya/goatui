import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { WireorderRelayFloristRow, WireorderOccasionRow, WireorderStemListRow, WireorderSubstitutionRow, WireorderCardMessageRow, WireorderVaseRow, WireorderColourBriefRow, WireorderVenueAccessRow, WireorderPhotoProofRow, WireorderCallbackRow, WireorderCoolerSlotRow, WireorderTicketRow } from "../src";

describe("wireorder rows", () => {
  it("WireorderRelayFloristRow says Accepted or Not accepted", () => {
    const { rerender } = render(<WireorderRelayFloristRow florist="Rose and Thorn" accepted />);
    expect(screen.getByText("Rose and Thorn")).toBeInTheDocument();
    expect(screen.getByText("Accepted")).toBeInTheDocument();
    rerender(<WireorderRelayFloristRow florist="Meadow Stems" accepted={false} />);
    expect(screen.getByText("Meadow Stems")).toBeInTheDocument();
    expect(screen.getByText("Not accepted")).toBeInTheDocument();
  });
  it("WireorderOccasionRow says Confirmed or Not confirmed", () => {
    const { rerender } = render(<WireorderOccasionRow occasion="Anniversary" confirmed />);
    expect(screen.getByText("Anniversary")).toBeInTheDocument();
    expect(screen.getByText("Confirmed")).toBeInTheDocument();
    rerender(<WireorderOccasionRow occasion="Get well" confirmed={false} />);
    expect(screen.getByText("Get well")).toBeInTheDocument();
    expect(screen.getByText("Not confirmed")).toBeInTheDocument();
  });
  it("WireorderStemListRow says Available or Unavailable", () => {
    const { rerender } = render(<WireorderStemListRow stems="Peonies, 12" available />);
    expect(screen.getByText("Peonies, 12")).toBeInTheDocument();
    expect(screen.getByText("Available")).toBeInTheDocument();
    rerender(<WireorderStemListRow stems="Tulips, 20" available={false} />);
    expect(screen.getByText("Tulips, 20")).toBeInTheDocument();
    expect(screen.getByText("Unavailable")).toBeInTheDocument();
  });
  it("WireorderSubstitutionRow says Allowed or Not allowed", () => {
    const { rerender } = render(<WireorderSubstitutionRow swap="Similar colour" allowed />);
    expect(screen.getByText("Similar colour")).toBeInTheDocument();
    expect(screen.getByText("Allowed")).toBeInTheDocument();
    rerender(<WireorderSubstitutionRow swap="Same flower only" allowed={false} />);
    expect(screen.getByText("Same flower only")).toBeInTheDocument();
    expect(screen.getByText("Not allowed")).toBeInTheDocument();
  });
  it("WireorderCardMessageRow says Written or Not written", () => {
    const { rerender } = render(<WireorderCardMessageRow message="Message card 1" written />);
    expect(screen.getByText("Message card 1")).toBeInTheDocument();
    expect(screen.getByText("Written")).toBeInTheDocument();
    rerender(<WireorderCardMessageRow message="Message card 2" written={false} />);
    expect(screen.getByText("Message card 2")).toBeInTheDocument();
    expect(screen.getByText("Not written")).toBeInTheDocument();
  });
  it("WireorderVaseRow says Included or Not included", () => {
    const { rerender } = render(<WireorderVaseRow vase="Glass cylinder" included />);
    expect(screen.getByText("Glass cylinder")).toBeInTheDocument();
    expect(screen.getByText("Included")).toBeInTheDocument();
    rerender(<WireorderVaseRow vase="Ceramic jug" included={false} />);
    expect(screen.getByText("Ceramic jug")).toBeInTheDocument();
    expect(screen.getByText("Not included")).toBeInTheDocument();
  });
  it("WireorderColourBriefRow says Matched or Not matched", () => {
    const { rerender } = render(<WireorderColourBriefRow brief="Soft pink and cream" matched />);
    expect(screen.getByText("Soft pink and cream")).toBeInTheDocument();
    expect(screen.getByText("Matched")).toBeInTheDocument();
    rerender(<WireorderColourBriefRow brief="Deep red" matched={false} />);
    expect(screen.getByText("Deep red")).toBeInTheDocument();
    expect(screen.getByText("Not matched")).toBeInTheDocument();
  });
  it("WireorderVenueAccessRow says Cleared or Not cleared", () => {
    const { rerender } = render(<WireorderVenueAccessRow venue="Chapel side door" cleared />);
    expect(screen.getByText("Chapel side door")).toBeInTheDocument();
    expect(screen.getByText("Cleared")).toBeInTheDocument();
    rerender(<WireorderVenueAccessRow venue="Hall loading bay" cleared={false} />);
    expect(screen.getByText("Hall loading bay")).toBeInTheDocument();
    expect(screen.getByText("Not cleared")).toBeInTheDocument();
  });
  it("WireorderPhotoProofRow says Sent or Not sent", () => {
    const { rerender } = render(<WireorderPhotoProofRow photo="Photo of bouquet" sent />);
    expect(screen.getByText("Photo of bouquet")).toBeInTheDocument();
    expect(screen.getByText("Sent")).toBeInTheDocument();
    rerender(<WireorderPhotoProofRow photo="Photo of wreath" sent={false} />);
    expect(screen.getByText("Photo of wreath")).toBeInTheDocument();
    expect(screen.getByText("Not sent")).toBeInTheDocument();
  });
  it("WireorderCallbackRow says Done or Not done", () => {
    const { rerender } = render(<WireorderCallbackRow call="Call sender" done />);
    expect(screen.getByText("Call sender")).toBeInTheDocument();
    expect(screen.getByText("Done")).toBeInTheDocument();
    rerender(<WireorderCallbackRow call="Call recipient" done={false} />);
    expect(screen.getByText("Call recipient")).toBeInTheDocument();
    expect(screen.getByText("Not done")).toBeInTheDocument();
  });
  it("WireorderCoolerSlotRow says Stored or Not stored", () => {
    const { rerender } = render(<WireorderCoolerSlotRow cooler="Cooler shelf 2" stored />);
    expect(screen.getByText("Cooler shelf 2")).toBeInTheDocument();
    expect(screen.getByText("Stored")).toBeInTheDocument();
    rerender(<WireorderCoolerSlotRow cooler="Cooler shelf 4" stored={false} />);
    expect(screen.getByText("Cooler shelf 4")).toBeInTheDocument();
    expect(screen.getByText("Not stored")).toBeInTheDocument();
  });
  it("WireorderTicketRow says Closed or Open", () => {
    const { rerender } = render(<WireorderTicketRow ticket="Order 8812" closed />);
    expect(screen.getByText("Order 8812")).toBeInTheDocument();
    expect(screen.getByText("Closed")).toBeInTheDocument();
    rerender(<WireorderTicketRow ticket="Order 8813" closed={false} />);
    expect(screen.getByText("Order 8813")).toBeInTheDocument();
    expect(screen.getByText("Open")).toBeInTheDocument();
  });
});
