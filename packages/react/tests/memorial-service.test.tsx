import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ServiceTimeVenueRow, OrderOfServiceRow, DressColourRequestRow, ProcessionParkingRow, LivestreamLinkRow, ReceptionRefreshmentsRow, ReadingEulogySlotRow, OrderOfMusicRow, CondolenceMessageRow, ServiceArrivalTimeRow, CondolenceBookTotalRow, ServiceRecordingRequestRow } from "../src";

describe("ServiceTimeVenueRow", () => {
  it("shows time, venue and address", () => {
    render(<ServiceTimeVenueRow time="Friday 11:00 am" venue="St Anne's Chapel" address="12 Church Lane" />);
    expect(screen.getByText("Friday 11:00 am")).toBeInTheDocument();
    expect(screen.getByText("St Anne's Chapel")).toBeInTheDocument();
    expect(screen.getByText("12 Church Lane")).toBeInTheDocument();
  });
});
describe("OrderOfServiceRow", () => {
  it("is a numbered list", () => {
    render(<OrderOfServiceRow items={[{ name: "Welcome" }, { name: "Reading", detail: "A friend" }]} />);
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.getByText("2.")).toBeInTheDocument();
    expect(screen.getByText("A friend")).toBeInTheDocument();
  });
});
describe("DressColourRequestRow", () => {
  it("shows the request as given", () => {
    render(<DressColourRequestRow request="Please wear a touch of yellow." note="Dark is welcome." />);
    expect(screen.getByText("Please wear a touch of yellow.")).toBeInTheDocument();
    expect(screen.getByText("Dark is welcome.")).toBeInTheDocument();
  });
});
describe("ProcessionParkingRow", () => {
  it("shows both notes", () => {
    render(<ProcessionParkingRow procession="Leaves at 12:15." parking="Behind the hall." />);
    expect(screen.getByText(/Leaves at 12:15\./)).toBeInTheDocument();
    expect(screen.getByText(/Behind the hall\./)).toBeInTheDocument();
  });
});
describe("LivestreamLinkRow", () => {
  it("names each state and opens", () => {
    const f = vi.fn();
    const { rerender } = render(<LivestreamLinkRow stream="Livestream" state="scheduled" onOpen={f} />);
    expect(screen.getByText("Scheduled")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Watch: Livestream" }));
    expect(f).toHaveBeenCalled();
    rerender(<LivestreamLinkRow stream="Livestream" state="live" />);
    expect(screen.getByText("Live now")).toBeInTheDocument();
    rerender(<LivestreamLinkRow stream="Livestream" state="recorded" />);
    expect(screen.getByText("Recording available")).toBeInTheDocument();
  });
});
describe("ReceptionRefreshmentsRow", () => {
  it("shows venue, time and refreshments", () => {
    render(<ReceptionRefreshmentsRow venue="Parish hall" time="1:00 pm" refreshments="Tea and coffee" />);
    expect(screen.getByText("Parish hall")).toBeInTheDocument();
    expect(screen.getByText("1:00 pm")).toBeInTheDocument();
    expect(screen.getByText("Tea and coffee")).toBeInTheDocument();
  });
});
describe("ReadingEulogySlotRow", () => {
  it("says Reading or Eulogy", () => {
    render(<ReadingEulogySlotRow slots={[{ who: "A friend", kind: "reading", time: "11:10 am" }, { who: "A sibling", kind: "eulogy" }]} />);
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.getByText("Reading")).toBeInTheDocument();
    expect(screen.getByText("Eulogy")).toBeInTheDocument();
  });
});
describe("OrderOfMusicRow", () => {
  it("lists pieces with moments", () => {
    render(<OrderOfMusicRow pieces={[{ title: "Clair de Lune", moment: "Reflection" }]} />);
    expect(screen.getByText("Clair de Lune")).toBeInTheDocument();
    expect(screen.getByText("Reflection")).toBeInTheDocument();
  });
});
describe("CondolenceMessageRow", () => {
  it("shows sender, date and message", () => {
    render(<CondolenceMessageRow from="A neighbour" date="Mar 2" message="Thinking of you." />);
    expect(screen.getByText("A neighbour · Mar 2")).toBeInTheDocument();
    expect(screen.getByText("Thinking of you.")).toBeInTheDocument();
  });
});
describe("ServiceArrivalTimeRow", () => {
  it("shows arrive by and start", () => {
    render(<ServiceArrivalTimeRow arriveBy="10:40 am" startsAt="11:00 am" />);
    expect(screen.getByText("10:40 am")).toBeInTheDocument();
    expect(screen.getByText("Starts 11:00 am")).toBeInTheDocument();
  });
});
describe("CondolenceBookTotalRow", () => {
  it("counts messages and opens", () => {
    const f = vi.fn();
    const { rerender } = render(<CondolenceBookTotalRow count={24} onOpen={f} />);
    expect(screen.getByText("24 messages")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Read messages" }));
    expect(f).toHaveBeenCalled();
    rerender(<CondolenceBookTotalRow count={1} />);
    expect(screen.getByText("1 message")).toBeInTheDocument();
  });
});
describe("ServiceRecordingRequestRow", () => {
  it("requests with a button, then names each state", () => {
    const f = vi.fn();
    const { rerender } = render(<ServiceRecordingRequestRow state="none" onRequest={f} />);
    fireEvent.click(screen.getByRole("button", { name: "Request recording" }));
    expect(f).toHaveBeenCalled();
    rerender(<ServiceRecordingRequestRow state="requested" />);
    expect(screen.getByText("Requested")).toBeInTheDocument();
    expect(screen.queryByRole("button")).toBeNull();
    rerender(<ServiceRecordingRequestRow state="available" />);
    expect(screen.getByText("Recording available")).toBeInTheDocument();
  });
});
