import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { TicketCardHx as TicketCard, SeatSectionChip, TicketTransferRow, GateWindowStrip, AddToWalletRow, ResalePriceBandTile, TicketQuantityStepper, DoorsCountdownTile, LineupSetTimeRow, AccessibleSeatingRequestRow, TicketScanStatusBanner, RefundPolicySummaryCard } from "../src";

describe("TicketCard", () => {
  it("shows event, details and the code image, or a void reason", () => {
    const { rerender, container } = render(<TicketCard event="Night Sky Festival" venue="Hall 2" when="Sat, Dec 12, 7 PM" details={[{ label: "Gate", value: "B" }]} qrSrc="data:image/gif;base64,R0lGODlhAQABAAAAACw=" qrCaption="TKT-1042" />);
    expect(screen.getByRole("group", { name: "Ticket for Night Sky Festival" })).toBeInTheDocument();
    expect(screen.getByText("TKT-1042")).toBeInTheDocument();
    expect(container.querySelector("img")).not.toBeNull();
    rerender(<TicketCard event="Night Sky Festival" voidReason="Used" />);
    expect(screen.getByText("Used")).toBeInTheDocument();
    expect(screen.getByText("No code yet")).toBeInTheDocument();
  });
});

describe("SeatSectionChip", () => {
  it("writes section, row and seat and the accessible word", () => {
    render(<SeatSectionChip section="112" row="F" seat="14" accessible />);
    expect(screen.getByText(/Sec 112 · Row F · Seat 14/)).toBeInTheDocument();
    expect(screen.getByText("Accessible")).toBeInTheDocument();
  });
  it("skips missing parts", () => {
    render(<SeatSectionChip section="GA" />);
    expect(screen.getByText("Sec GA")).toBeInTheDocument();
  });
});

describe("TicketTransferRow", () => {
  it("sends, then shows cancel while pending", () => {
    const s = vi.fn(); const c = vi.fn();
    const { rerender } = render(<TicketTransferRow name="Sam" contact="sam@x.co" onTransfer={s} onCancel={c} />);
    fireEvent.click(screen.getByRole("button", { name: "Send ticket to Sam" }));
    expect(s).toHaveBeenCalled();
    rerender(<TicketTransferRow name="Sam" status="pending" onTransfer={s} onCancel={c} />);
    expect(screen.getByText("Waiting for them to accept")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Cancel transfer to Sam" }));
    expect(c).toHaveBeenCalled();
    rerender(<TicketTransferRow name="Sam" status="accepted" onTransfer={s} onCancel={c} />);
    expect(screen.queryByRole("button")).toBeNull();
    rerender(<TicketTransferRow name="Sam" status="declined" onTransfer={s} />);
    expect(screen.getByRole("button", { name: "Send ticket to Sam" })).toBeInTheDocument();
  });
});

describe("GateWindowStrip", () => {
  it("marks assigned and open windows in text", () => {
    render(<GateWindowStrip windows={[{ id: "a", gate: "A", range: "18:00 - 18:30" }, { id: "b", gate: "B", range: "18:30 - 19:00" }]} assigned="b" current="a" />);
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.getByText("Your window")).toBeInTheDocument();
    expect(screen.getByText("Open now")).toBeInTheDocument();
  });
});

describe("AddToWalletRow", () => {
  it("adds per provider and disables added ones", () => {
    const f = vi.fn();
    render(<AddToWalletRow onAdd={f} added={["google"]} />);
    fireEvent.click(screen.getByRole("button", { name: "Add to Apple Wallet" }));
    expect(f).toHaveBeenCalledWith("apple");
    expect(screen.getByRole("button", { name: /Added to Google Wallet/ })).toBeDisabled();
  });
});

describe("ResalePriceBandTile", () => {
  it("says where the price sits and flags the cap", () => {
    const { rerender } = render(<ResalePriceBandTile low={80} high={120} price={95} faceValue={90} />);
    expect(screen.getByText("Usually $80 to $120")).toBeInTheDocument();
    expect(screen.getByText(/In the usual range/)).toBeInTheDocument();
    rerender(<ResalePriceBandTile low={80} high={120} price={60} />);
    expect(screen.getByText(/Below the usual range/)).toBeInTheDocument();
    rerender(<ResalePriceBandTile low={80} high={120} price={150} cap={130} />);
    expect(screen.getByText(/Over the \$130 cap/)).toBeInTheDocument();
  });
});

describe("TicketQuantityStepper", () => {
  it("steps within limits and shows fee and total", () => {
    const f = vi.fn();
    const { rerender } = render(<TicketQuantityStepper quantity={2} onQuantityChange={f} unitPrice={50} feePerTicket={6.5} />);
    expect(screen.getByText("$100.00")).toBeInTheDocument();
    expect(screen.getByText("$13.00")).toBeInTheDocument();
    expect(screen.getByText("$113.00")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "More tickets" }));
    expect(f).toHaveBeenCalledWith(3);
    rerender(<TicketQuantityStepper quantity={1} onQuantityChange={f} unitPrice={50} />);
    expect(screen.getByRole("button", { name: "Fewer tickets" })).toBeDisabled();
    expect(screen.queryByText(/Service fee/)).toBeNull();
    rerender(<TicketQuantityStepper quantity={8} onQuantityChange={f} unitPrice={50} />);
    expect(screen.getByRole("button", { name: "More tickets" })).toBeDisabled();
    expect(screen.getByText("Limit of 8 per order")).toBeInTheDocument();
  });
});

describe("DoorsCountdownTile", () => {
  it("counts down and switches to open", () => {
    const { rerender } = render(<DoorsCountdownTile doorsAt="2026-12-12T19:00:00" now="2026-12-12T16:45:00" doorsLabel="7:00 PM" />);
    expect(screen.getByRole("timer")).toHaveTextContent("2h 15m");
    expect(screen.getByText("until doors at 7:00 PM")).toBeInTheDocument();
    rerender(<DoorsCountdownTile doorsAt="2026-12-14T19:00:00" now="2026-12-12T16:45:00" />);
    expect(screen.getByRole("timer")).toHaveTextContent("2d 2h");
    rerender(<DoorsCountdownTile doorsAt="2026-12-12T19:00:00" now="2026-12-12T19:00:00" />);
    expect(screen.getByRole("timer")).toHaveTextContent("Open");
  });
});

describe("LineupSetTimeRow", () => {
  it("marks live and done sets and toggles save", () => {
    const f = vi.fn();
    const { rerender } = render(<LineupSetTimeRow artist="Nova" stage="Main" start="20:00" end="21:00" now="20:30" saved={false} onSavedChange={f} />);
    expect(screen.getByText("Live now")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Remind me about Nova" }));
    expect(f).toHaveBeenCalledWith(true);
    rerender(<LineupSetTimeRow artist="Nova" start="20:00" end="21:00" now="21:30" />);
    expect(screen.getByText("Done")).toBeInTheDocument();
    rerender(<LineupSetTimeRow artist="Nova" start="20:00" end="21:00" now="19:00" />);
    expect(screen.queryByText("Live now")).toBeNull();
    expect(screen.queryByText("Done")).toBeNull();
  });
});

describe("AccessibleSeatingRequestRow", () => {
  it("toggles needs and edits the note", () => {
    const f = vi.fn(); const n = vi.fn();
    render(<AccessibleSeatingRequestRow value={["aisle"]} onValueChange={f} note="" onNoteChange={n} />);
    expect(screen.getByRole("checkbox", { name: "Aisle access" })).toBeChecked();
    fireEvent.click(screen.getByRole("checkbox", { name: "Wheelchair space" }));
    expect(f).toHaveBeenCalledWith(["aisle", "wheelchair"]);
    fireEvent.click(screen.getByRole("checkbox", { name: "Aisle access" }));
    expect(f).toHaveBeenCalledWith([]);
    fireEvent.change(screen.getByRole("textbox", { name: "Note for the venue" }), { target: { value: "Near exit" } });
    expect(n).toHaveBeenCalledWith("Near exit");
  });
});

describe("TicketScanStatusBanner", () => {
  it.each([["ready", "Ready to scan", "status"], ["valid", "Valid ticket", "status"], ["used", "Already used", "alert"], ["invalid", "Not valid", "alert"]] as const)("%s", (s, text, role) => {
    render(<TicketScanStatusBanner status={s} detail="Gate B" />);
    expect(screen.getByRole(role)).toHaveTextContent(text);
    expect(screen.getByText("Gate B")).toBeInTheDocument();
  });
});

describe("RefundPolicySummaryCard", () => {
  it("marks the current tier and opens the full policy", () => {
    const f = vi.fn();
    render(<RefundPolicySummaryCard tiers={[{ id: "a", until: "Until Dec 1", refund: "100% back" }, { id: "b", until: "Until Dec 10", refund: "50% back" }]} currentTier="b" feeNote="Service fees are not refunded" onViewFull={f} />);
    expect(screen.getByText("Now")).toBeInTheDocument();
    expect(screen.getByText("Service fees are not refunded")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Read the full policy" }));
    expect(f).toHaveBeenCalled();
  });
});
