import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { PrivateViewInvitationRow, ArtistStatementRow, ArtworkPriceEditionRow, FramingOptionRow, ArtistTalkEventRow, MailingListPreferenceRow, ArtworkMediumDimensionsRow, ExhibitionRoomLabelRow, ArtworkInterestRegisterRow, GalleryVisitorCapacityRow, ArtworkConditionReportRow, PressCoverageLinkRow } from "../src";

describe("PrivateViewInvitationRow", () => {
  it("names each reply", () => {
    const { rerender } = render(<PrivateViewInvitationRow event="Spring" when="Thu" reply="invited" />);
    expect(screen.getByText("Invited")).toBeInTheDocument();
    rerender(<PrivateViewInvitationRow event="Spring" when="Thu" reply="accepted" />);
    expect(screen.getByText("Accepted")).toBeInTheDocument();
    rerender(<PrivateViewInvitationRow event="Spring" when="Thu" reply="declined" />);
    expect(screen.getByText("Declined")).toBeInTheDocument();
  });
});
describe("ArtistStatementRow", () => {
  it("shows artist and statement", () => {
    render(<ArtistStatementRow artist="Mara Voss" statement="Light in empty rooms." />);
    expect(screen.getByText("Mara Voss")).toBeInTheDocument();
    expect(screen.getByText("Light in empty rooms.")).toBeInTheDocument();
  });
});
describe("ArtworkPriceEditionRow", () => {
  it("shows price and edition", () => {
    render(<ArtworkPriceEditionRow artwork="Quiet Room" price="$1,800" edition="3 of 10" />);
    expect(screen.getByText("$1,800")).toBeInTheDocument();
    expect(screen.getByText("Edition 3 of 10")).toBeInTheDocument();
  });
});
describe("FramingOptionRow", () => {
  it("is a radio group", () => {
    const f = vi.fn();
    render(<FramingOptionRow value="framed" unframedPrice="$1,800" framedPrice="$2,100" onValueChange={f} />);
    expect(screen.getByRole("radio", { name: /Framed/ })).toHaveAttribute("aria-checked", "true");
    fireEvent.click(screen.getByRole("radio", { name: /Unframed/ }));
    expect(f).toHaveBeenCalledWith("unframed");
  });
});
describe("ArtistTalkEventRow", () => {
  it("reserves with a button, then says Seat reserved", () => {
    const f = vi.fn();
    const { rerender } = render(<ArtistTalkEventRow talk="In the studio" when="Sat" reserved={false} onReserve={f} />);
    fireEvent.click(screen.getByRole("button", { name: "Reserve a seat" }));
    expect(f).toHaveBeenCalled();
    rerender(<ArtistTalkEventRow talk="In the studio" when="Sat" reserved />);
    expect(screen.getByText("Seat reserved")).toBeInTheDocument();
    expect(screen.queryByRole("button")).toBeNull();
  });
});
describe("MailingListPreferenceRow", () => {
  it("is a switch with On or Off in words", () => {
    const f = vi.fn();
    render(<MailingListPreferenceRow subscribed={false} onSubscribedChange={f} />);
    expect(screen.getByText("Off")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("switch"));
    expect(f).toHaveBeenCalledWith(true);
  });
});
describe("ArtworkMediumDimensionsRow", () => {
  it("shows medium and size", () => {
    render(<ArtworkMediumDimensionsRow medium="Oil on linen" dimensions="90 x 120 cm" />);
    expect(screen.getByText("Oil on linen")).toBeInTheDocument();
    expect(screen.getByText("90 x 120 cm")).toBeInTheDocument();
  });
});
describe("ExhibitionRoomLabelRow", () => {
  it("counts works", () => {
    const { rerender } = render(<ExhibitionRoomLabelRow room="Room 2" works={8} />);
    expect(screen.getByText("8 works")).toBeInTheDocument();
    rerender(<ExhibitionRoomLabelRow room="Room 2" works={1} />);
    expect(screen.getByText("1 work")).toBeInTheDocument();
  });
});
describe("ArtworkInterestRegisterRow", () => {
  it("registers with a button, then says Interest registered", () => {
    const f = vi.fn();
    const { rerender } = render(<ArtworkInterestRegisterRow artwork="Quiet Room" registered={false} onRegister={f} />);
    fireEvent.click(screen.getByRole("button", { name: "Register interest" }));
    expect(f).toHaveBeenCalled();
    rerender(<ArtworkInterestRegisterRow artwork="Quiet Room" registered />);
    expect(screen.getByText("Interest registered")).toBeInTheDocument();
  });
});
describe("GalleryVisitorCapacityRow", () => {
  it("says Space available or Full", () => {
    const { rerender } = render(<GalleryVisitorCapacityRow current={18} capacity={40} />);
    expect(screen.getByText("Space available")).toBeInTheDocument();
    expect(screen.getByText("18 of 40")).toBeInTheDocument();
    rerender(<GalleryVisitorCapacityRow current={40} capacity={40} />);
    expect(screen.getByText("Full")).toBeInTheDocument();
  });
});
describe("ArtworkConditionReportRow", () => {
  it("names each condition", () => {
    const { rerender } = render(<ArtworkConditionReportRow condition="excellent" reportDate="Mar 2" />);
    expect(screen.getByText("Excellent condition")).toBeInTheDocument();
    rerender(<ArtworkConditionReportRow condition="good" reportDate="Mar 2" />);
    expect(screen.getByText("Good condition")).toBeInTheDocument();
    rerender(<ArtworkConditionReportRow condition="fair" reportDate="Mar 2" />);
    expect(screen.getByText("Fair condition")).toBeInTheDocument();
  });
});
describe("PressCoverageLinkRow", () => {
  it("opens with a Read button", () => {
    const f = vi.fn();
    render(<PressCoverageLinkRow outlet="Arts Weekly" headline="A quiet show" onOpen={f} />);
    fireEvent.click(screen.getByRole("button", { name: "Read: A quiet show" }));
    expect(f).toHaveBeenCalled();
  });
});
