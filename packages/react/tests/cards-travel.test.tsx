import { describe, expect, it, vi } from "vitest";
import { createRef } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { BoardingPass } from "../src/components/boarding-pass";

const base = {
  airline: "Meridian Air",
  from: { code: "BLR", city: "Bengaluru", time: "21:45" },
  to: { code: "SFO", city: "San Francisco", time: "06:10" },
  passenger: "Jamie Lane",
  flight: "MX 418",
  date: "07 DEC",
  seat: "14A",
};

describe("BoardingPass", () => {
  it("renders route, meta and forwards the ref", () => {
    const ref = createRef<HTMLDivElement>();
    render(<BoardingPass ref={ref} className="extra" travelClass="Economy" gate="C7" {...base} />);
    expect(screen.getByText("BLR")).toBeInTheDocument();
    expect(screen.getByText("San Francisco")).toBeInTheDocument();
    expect(screen.getByText("C7")).toBeInTheDocument();
    expect(ref.current).toHaveClass("extra");
  });
  it("flips uncontrolled and reports changes", () => {
    const onChange = vi.fn();
    render(<BoardingPass {...base} onFlippedChange={onChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Show barcode" }));
    expect(onChange).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Back to pass" })).toBeInTheDocument();
  });
  it("respects controlled flipped", () => {
    render(<BoardingPass {...base} flipped />);
    expect(screen.getByRole("button", { name: "Back to pass" })).toBeInTheDocument();
  });
});

import { VinylRecord } from "../src/components/vinyl-record";
import { MatchTicket } from "../src/components/match-ticket";
import { ThermalReceipt } from "../src/components/thermal-receipt";

describe("VinylRecord", () => {
  it("toggles playing and spins the platter", () => {
    const onChange = vi.fn();
    render(<VinylRecord title="Sundown" artist="Khruangbin" onPlayingChange={onChange} />);
    expect(screen.getByTestId("vinyl-platter")).toHaveAttribute("data-spinning", "false");
    fireEvent.click(screen.getByRole("button", { name: "Play" }));
    expect(onChange).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Pause" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByTestId("vinyl-platter")).toHaveAttribute("data-spinning", "true");
  });
  it("is controllable and forwards ref", () => {
    const ref = createRef<HTMLDivElement>();
    render(<VinylRecord ref={ref} className="x" title="T" artist="A" playing />);
    expect(screen.getByRole("button", { name: "Pause" })).toBeInTheDocument();
    expect(ref.current).toHaveClass("x");
  });
});

describe("MatchTicket", () => {
  const props = { league: "Coastal League", round: "Matchday 17", home: { name: "Harbour City", short: "HC" }, away: { name: "Northgate Utd", short: "NU" }, kickoff: "Sat 07 Dec", venue: "Tidebreak", seat: "East B 34", stubCode: "B·12·34" };
  it("tears and reattaches with the keyboard", () => {
    const onChange = vi.fn();
    render(<MatchTicket {...props} onTornChange={onChange} />);
    const stub = screen.getByRole("button", { name: /Admit one/ });
    fireEvent.keyDown(stub, { key: "Enter" });
    expect(onChange).toHaveBeenLastCalledWith(true);
    expect(stub).toHaveAttribute("data-torn", "true");
    fireEvent.keyDown(stub, { key: "Enter" });
    expect(stub).toHaveAttribute("data-torn", "false");
  });
  it("starts torn when defaultTorn", () => {
    render(<MatchTicket {...props} defaultTorn />);
    expect(screen.getByRole("button", { name: /Admit one/ })).toHaveAttribute("data-torn", "true");
  });
});

describe("ThermalReceipt", () => {
  it("renders lines and total, moves with arrow keys", () => {
    const ref = createRef<HTMLDivElement>();
    render(<ThermalReceipt ref={ref} merchant="Kiosk Coffee" lines={[{ label: "Flat white", amount: "4.80" }]} total="$4.80" />);
    expect(screen.getByText("Flat white")).toBeInTheDocument();
    expect(screen.getByText("$4.80")).toBeInTheDocument();
    fireEvent.keyDown(ref.current!, { key: "ArrowRight" });
    expect(ref.current).toHaveAttribute("aria-roledescription", "Draggable card");
  });
});
