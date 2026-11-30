import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { OrderStatusHero, ShipmentPackageCard, DeliveryProofTile, OrderRatingRow, ReorderButtonRow, WarrantyRegistrationCard, CareInstructionList, OrderHelpOptionList, OrderEditWindowChip, GiftReceiptToggleRow, InvoiceDownloadRowHx as InvoiceDownloadRow, OrderItemThumbStack } from "../src";

describe("OrderStatusHero", () => {
  it("marks the current stage and shows headline and ETA", () => {
    render(<OrderStatusHero stage="shipped" headline="Arriving Tuesday" eta="Between 2 and 6 PM" orderNumber="A-1001" />);
    expect(screen.getByRole("heading", { name: "Arriving Tuesday" })).toBeInTheDocument();
    expect(screen.getByText("Between 2 and 6 PM")).toBeInTheDocument();
    const items = screen.getAllByRole("listitem");
    expect(items).toHaveLength(5);
    expect(items[2]).toHaveAttribute("aria-current", "step");
    expect(items[0]).toHaveTextContent("done");
    expect(items[4]).toHaveTextContent("upcoming");
  });
});

describe("ShipmentPackageCard", () => {
  it("lists items, copies tracking and links to tracking", () => {
    const f = vi.fn();
    render(<ShipmentPackageCard heading="Package 1 of 2" carrier="UPS" trackingNumber="1Z999" status="In transit" items={[{ id: "a", name: "Shirt", quantity: 2 }]} trackUrl="https://t.example/1Z999" onCopyTracking={f} />);
    expect(screen.getByText("x2")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Copy tracking number" }));
    expect(f).toHaveBeenCalledWith("1Z999");
    expect(screen.getByRole("link", { name: "Track package" })).toHaveAttribute("href", "https://t.example/1Z999");
  });
});

describe("DeliveryProofTile", () => {
  it("opens the photo and reports a problem", () => {
    const o = vi.fn(); const r = vi.fn();
    render(<DeliveryProofTile src="p.jpg" place="Left at front door" time="Delivered Dec 3" onOpen={o} onReportProblem={r} />);
    fireEvent.click(screen.getByRole("button", { name: "Open delivery photo" }));
    fireEvent.click(screen.getByRole("button", { name: "Report a problem" }));
    expect(o).toHaveBeenCalled(); expect(r).toHaveBeenCalled();
  });
  it("shows a no photo state when missing or broken", () => {
    const { rerender } = render(<DeliveryProofTile place="Mailroom" time="t" />);
    expect(screen.getByText("No delivery photo")).toBeInTheDocument();
    rerender(<DeliveryProofTile src="bad.jpg" place="Mailroom" time="t" />);
    fireEvent.error(screen.getByRole("img"));
    expect(screen.getByText("No delivery photo")).toBeInTheDocument();
  });
});

describe("OrderRatingRow", () => {
  it("rates by click and arrow keys, clamps, and says thanks", () => {
    const f = vi.fn();
    const { rerender } = render(<OrderRatingRow value={0} onValueChange={f} />);
    fireEvent.click(screen.getByRole("radio", { name: /^4 stars/ }));
    expect(f).toHaveBeenCalledWith(4);
    rerender(<OrderRatingRow value={5} onValueChange={f} />);
    fireEvent.keyDown(screen.getByRole("radio", { name: /^5 stars/ }), { key: "ArrowRight" });
    expect(f).toHaveBeenLastCalledWith(5);
    fireEvent.keyDown(screen.getByRole("radio", { name: /^5 stars/ }), { key: "ArrowLeft" });
    expect(f).toHaveBeenLastCalledWith(4);
    expect(screen.getByRole("status")).toHaveTextContent("Thanks for rating: Excellent");
  });
});

describe("ReorderButtonRow", () => {
  it("reorders, notes unavailable items, and busy state disables", () => {
    const f = vi.fn();
    const { rerender } = render(<ReorderButtonRow summary="3 items, $84.00" unavailableCount={1} onReorder={f} />);
    expect(screen.getByText("1 item is no longer available")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Reorder" }));
    expect(f).toHaveBeenCalled();
    rerender(<ReorderButtonRow summary="x" unavailableCount={2} loading onReorder={f} />);
    expect(screen.getByText("2 items are no longer available")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Adding" })).toBeDisabled();
  });
});

describe("WarrantyRegistrationCard", () => {
  it("registers a trimmed serial, shows errors and the registered state", () => {
    const reg = vi.fn();
    const { rerender } = render(<WarrantyRegistrationCard productName="Kettle" coverage="2 years" serial="" onSerialChange={() => {}} onRegister={reg} />);
    expect(screen.getByRole("button", { name: "Register" })).toBeDisabled();
    rerender(<WarrantyRegistrationCard productName="Kettle" coverage="2 years" serial=" ab12 " onSerialChange={() => {}} onRegister={reg} error="Serial not found" />);
    expect(screen.getByRole("alert")).toHaveTextContent("Serial not found");
    fireEvent.click(screen.getByRole("button", { name: "Register" }));
    expect(reg).toHaveBeenCalledWith("ab12");
    rerender(<WarrantyRegistrationCard productName="Kettle" coverage="2 years" serial="ab12" onSerialChange={() => {}} onRegister={reg} registered registeredNote="Covered until Dec 3, 2028" />);
    expect(screen.getByRole("status")).toHaveTextContent("Covered until Dec 3, 2028");
    expect(screen.queryByRole("button", { name: "Register" })).toBeNull();
  });
});

describe("CareInstructionList", () => {
  it("states do and do not in text for screen readers", () => {
    render(<CareInstructionList items={[{ id: "1", text: "Machine wash cold", kind: "do" }, { id: "2", text: "Bleach", kind: "dont" }]} />);
    expect(screen.getByText("Do:")).toBeInTheDocument();
    expect(screen.getByText("Do not:")).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
  });
});

describe("OrderHelpOptionList", () => {
  it("selects and explains disabled options", () => {
    const f = vi.fn();
    render(<OrderHelpOptionList onOptionSelect={f} options={[{ id: "late", title: "Where is my order", description: "Track it" }, { id: "ret", title: "Return an item", disabled: true, disabledReason: "Return window closed" }]} />);
    fireEvent.click(screen.getByRole("button", { name: /Where is my order/ }));
    expect(f).toHaveBeenCalledWith("late");
    expect(screen.getByRole("button", { name: /Return an item/ })).toBeDisabled();
    expect(screen.getByText("Return window closed")).toBeInTheDocument();
  });
});

describe("OrderEditWindowChip", () => {
  const now = "2026-12-01T10:00:00Z";
  it("formats days, hours and minutes, and closed", () => {
    const { rerender } = render(<OrderEditWindowChip closesAt="2026-12-03T12:00:00Z" now={now} />);
    expect(screen.getByRole("status")).toHaveTextContent("Cancel or edit for 2d 2h");
    rerender(<OrderEditWindowChip closesAt="2026-12-01T13:30:00Z" now={now} />);
    expect(screen.getByRole("status")).toHaveTextContent("Cancel or edit for 3h 30m");
    rerender(<OrderEditWindowChip closesAt="2026-12-01T10:20:00Z" now={now} />);
    expect(screen.getByRole("status")).toHaveTextContent("Cancel or edit for 20m");
    rerender(<OrderEditWindowChip closesAt="2026-12-01T09:00:00Z" now={now} action="Cancel" />);
    expect(screen.getByRole("status")).toHaveTextContent("Cancel closed");
  });
  it("renders nothing for an invalid date", () => {
    const { container } = render(<OrderEditWindowChip closesAt="nope" now={now} />);
    expect(container).toBeEmptyDOMElement();
  });
});

describe("GiftReceiptToggleRow", () => {
  it("toggles and shows the share text only when on", () => {
    const f = vi.fn(); const c = vi.fn();
    const { rerender } = render(<GiftReceiptToggleRow checked={false} onCheckedChange={f} shareText="goat.shop/g/abc" onCopyShare={c} />);
    expect(screen.queryByText("goat.shop/g/abc")).toBeNull();
    fireEvent.click(screen.getByRole("switch", { name: "Gift receipt" }));
    expect(f).toHaveBeenCalledWith(true);
    rerender(<GiftReceiptToggleRow checked onCheckedChange={f} shareText="goat.shop/g/abc" onCopyShare={c} />);
    fireEvent.click(screen.getByRole("button", { name: "Copy" }));
    expect(c).toHaveBeenCalled();
  });
});

describe("InvoiceDownloadRow", () => {
  it("renders a download link, a button, or a pending note", () => {
    const f = vi.fn();
    const { rerender } = render(<InvoiceDownloadRow name="Invoice INV-1" meta="PDF, 84 KB" href="/inv.pdf" />);
    expect(screen.getByRole("link", { name: "Download Invoice INV-1" })).toHaveAttribute("href", "/inv.pdf");
    rerender(<InvoiceDownloadRow name="Invoice INV-1" meta="PDF, 84 KB" onDownload={f} />);
    fireEvent.click(screen.getByRole("button", { name: "Download Invoice INV-1" }));
    expect(f).toHaveBeenCalled();
    rerender(<InvoiceDownloadRow name="Invoice INV-1" meta="PDF" pending />);
    expect(screen.getByText("Available after delivery")).toBeInTheDocument();
    expect(screen.queryByRole("button")).toBeNull();
  });
});

describe("OrderItemThumbStack", () => {
  it("caps thumbnails with a +N tile and names all items", () => {
    const items = Array.from({ length: 6 }, (_, i) => ({ id: String(i), src: `${i}.jpg`, name: `Item ${i}` }));
    render(<OrderItemThumbStack items={items} max={4} />);
    expect(screen.getByText("+2")).toBeInTheDocument();
    expect(screen.getByRole("img")).toHaveAttribute("aria-label", expect.stringContaining("6 items"));
  });
});
