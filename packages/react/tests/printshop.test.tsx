import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { PrintSizeRow } from "../src/components/print-size-row";
import { PrintFinishRow } from "../src/components/print-finish-row";
import { PrintQtyRow } from "../src/components/print-qty-row";
import { PrintBookRow } from "../src/components/print-book-row";
import { PrintCanvasRow } from "../src/components/print-canvas-row";
import { PrintPassportRow } from "../src/components/print-passport-row";
import { PrintProofRow } from "../src/components/print-proof-row";
import { PrintTurnRow } from "../src/components/print-turn-row";
import { PrintHandoverRow } from "../src/components/print-handover-row";
import { PrintTierRow } from "../src/components/print-tier-row";
import { PrintCheckRow } from "../src/components/print-check-row";
import { PrintJobsRow } from "../src/components/print-jobs-row";

describe("print shop family", () => {
  it("PrintSizeRow picks a size and writes it out", () => {
    const fn = vi.fn();
    render(<PrintSizeRow onSelectedChange={fn} sizes={[{ id: "a", label: "10 x 15 cm", width: 10, height: 15, price: 0.3 }, { id: "b", label: "20 x 30 cm", width: 20, height: 30, price: 1.8 }]} />);
    expect(screen.getByText("Pick a size")).toBeTruthy();
    fireEvent.click(screen.getAllByRole("radio")[1]);
    expect(fn).toHaveBeenCalledWith("b");
    expect(screen.getByRole("status").textContent).toBe("20 x 30 cm, $1.80 each");
  });
  it("PrintFinishRow states the sheen", () => {
    render(<PrintFinishRow defaultSelected="g" finishes={[{ id: "m", name: "Matt", sheen: 1 }, { id: "g", name: "Gloss", sheen: 3, fee: 0.1 }]} />);
    expect(screen.getByRole("status").textContent).toBe("Gloss, sheen 3 of 3");
    expect(screen.getAllByText(/Sheen 3 of 3/).length).toBeGreaterThan(0);
  });
  it("PrintQtyRow presses a preset and stops at the limits", () => {
    const fn = vi.fn();
    render(<PrintQtyRow presets={[1, 10]} max={11} onQuantityChange={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "10" }));
    expect(fn).toHaveBeenCalledWith(10);
    fireEvent.click(screen.getByRole("button", { name: "More" }));
    expect((screen.getByRole("button", { name: "More" }) as HTMLButtonElement).disabled).toBe(true);
    expect(screen.getByText("11 prints, highest")).toBeTruthy();
  });
  it("PrintBookRow steps by two and prices extra pages", () => {
    const fn = vi.fn();
    render(<PrintBookRow extraPerPage={0.75} onPagesChange={fn} />);
    expect(screen.getByText("24 pages, Base price")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "More pages" }));
    expect(fn).toHaveBeenCalledWith(26);
    expect(screen.getByText("26 pages, 2 extra, $1.50 extra")).toBeTruthy();
  });
  it("PrintCanvasRow adds up the extras", () => {
    const fn = vi.fn();
    render(<PrintCanvasRow hangFee={4} onCanvasChange={fn} depths={[{ id: "s", name: "Slim" }, { id: "d", name: "Deep", fee: 6 }]} frames={[{ id: "n", name: "No frame" }, { id: "b", name: "Black", fee: 24 }]} />);
    fireEvent.click(screen.getByRole("radio", { name: /Deep/ }));
    fireEvent.click(screen.getByRole("radio", { name: /Black/ }));
    fireEvent.click(screen.getByRole("switch"));
    expect(fn).toHaveBeenLastCalledWith("d", "b", true);
    expect(screen.getByRole("status").textContent).toBe("Deep, Black, hanging kit, $34.00 extra");
  });
  it("PrintPassportRow counts the specs that meet", () => {
    render(<PrintPassportRow document="Passport" size="35 x 45 mm" specs={[{ id: "a", label: "Size", required: "35 x 45", status: "meets" }, { id: "b", label: "Head", required: "32 to 36 mm", status: "check" }]} />);
    expect(screen.getByText("1 of 2 specs meet")).toBeTruthy();
    expect(screen.getByText("Needs a check")).toBeTruthy();
  });
  it("PrintProofRow approves and reopens", () => {
    const fn = vi.fn();
    render(<PrintProofRow proof="Book" onApprove={fn} />);
    expect(screen.getByText("Waiting for your approval")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Approve" }));
    expect(fn).toHaveBeenCalled();
    expect(screen.getByText("Approved")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Reopen" }));
    expect(screen.getByText("Waiting for your approval")).toBeTruthy();
  });
  it("PrintProofRow records a change request", () => {
    const fn = vi.fn();
    render(<PrintProofRow proof="Book" onRequestChanges={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Request changes" }));
    expect(fn).toHaveBeenCalled();
    expect(screen.getByText("Changes requested")).toBeTruthy();
  });
  it("PrintTurnRow swaps in the rush text", () => {
    render(<PrintTurnRow overall={{ standard: "Fri", rush: "Tue" }} lines={[{ id: "a", item: "Prints", standard: "1 hour", rush: "20 min", inOrder: true }, { id: "b", item: "Book", standard: "5 days" }]} />);
    expect(screen.getByText("1 hour")).toBeTruthy();
    expect(screen.getByText("Not in your order")).toBeTruthy();
    fireEvent.click(screen.getByRole("switch"));
    expect(screen.getByText("20 min")).toBeTruthy();
    expect(screen.getByText("Whole order: Tue")).toBeTruthy();
  });
  it("PrintHandoverRow switches panels and answers arrow keys", () => {
    const fn = vi.fn();
    render(<PrintHandoverRow onModeChange={fn} delivery={{ address: "14 Lane", fee: "$4.50", estimate: "Wed" }} collect={{ store: "Lens and Ink", hours: "9 to 5", ready: "Tue" }} />);
    expect(screen.getByRole("status").textContent).toBe("Delivery to 14 Lane, $4.50");
    fireEvent.keyDown(screen.getByRole("tab", { name: "Delivery" }), { key: "ArrowRight" });
    expect(fn).toHaveBeenCalledWith("collect");
    expect(screen.getByRole("status").textContent).toBe("Collect at Lens and Ink");
  });
  it("PrintTierRow finds the break and the next one", () => {
    render(<PrintTierRow quantity={12} breaks={[{ from: 1, price: 0.3 }, { from: 10, price: 0.26 }, { from: 50, price: 0.22 }]} />);
    expect(screen.getByRole("status").textContent).toBe("At 12 prints, $0.26 each, 38 more for $0.22 each");
  });
  it("PrintTierRow reaches the lowest price", () => {
    render(<PrintTierRow quantity={60} breaks={[{ from: 1, price: 0.3 }, { from: 50, price: 0.22 }]} />);
    expect(screen.getByRole("status").textContent).toBe("At 60 prints, $0.22 each, Lowest price reached");
  });
  it("PrintCheckRow counts results", () => {
    render(<PrintCheckRow file="a.jpg" checks={[{ id: "a", label: "Resolution", result: "pass" }, { id: "b", label: "Profile", result: "warn" }, { id: "c", label: "Size", result: "fail" }]} />);
    expect(screen.getByText("1 passed, 1 to review, 1 failed")).toBeTruthy();
    expect(screen.getByText("Failed")).toBeTruthy();
  });
  it("PrintJobsRow counts packed or shipped jobs", () => {
    render(<PrintJobsRow order="PS-1" jobs={[{ id: "a", name: "Prints", state: "packed" }, { id: "b", name: "Canvas", state: "printing" }, { id: "c", name: "Book", state: "shipped" }]} />);
    expect(screen.getByText("2 of 3 jobs packed or shipped")).toBeTruthy();
    expect(screen.getByText("Printing")).toBeTruthy();
  });
});
