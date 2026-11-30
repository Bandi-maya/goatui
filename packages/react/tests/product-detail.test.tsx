import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ProductGalleryZoom, VariantPicker, SizeGuideTable, DeliveryEstimateCard, StickyCartBar, SpecSheet, BundleUpsellRow, StockStepper, FreeShippingMeter, ReturnPolicyRow, ProductQaThread, TrustStrip } from "../src";

describe("product detail family", () => {
  it("ProductGalleryZoom changes image and toggles zoom", () => {
    const fn = vi.fn();
    render(<ProductGalleryZoom onIndexChange={fn} images={[{ id: "a", src: "a.png", alt: "Front" }, { id: "b", src: "b.png", alt: "Side" }]} />);
    fireEvent.click(screen.getByRole("button", { name: "Zoom in" }));
    expect(screen.getByRole("button", { name: "Zoom out" }).getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(screen.getByRole("button", { name: "Show image 2: Side" }));
    expect(fn).toHaveBeenCalledWith(1);
    expect(screen.getByRole("button", { name: "Zoom in" })).toBeTruthy();
  });
  it("VariantPicker picks and blocks sold out", () => {
    const fn = vi.fn();
    render(<VariantPicker onValueChange={fn} options={[{ id: "o", label: "Olive", swatch: "#556b2f" }, { id: "s", label: "Sand", swatch: "#d9c7a0" }, { id: "k", label: "Black", swatch: "#111", unavailable: true }]} />);
    fireEvent.click(screen.getByRole("radio", { name: "Sand" }));
    expect(fn).toHaveBeenCalledWith("s");
    fireEvent.click(screen.getByRole("radio", { name: "Black, sold out" }));
    expect(fn).toHaveBeenCalledTimes(1);
  });
  it("SizeGuideTable converts units and selects", () => {
    const fn = vi.fn();
    render(<SizeGuideTable onSizeSelect={fn} selectedSize="M" columns={["Chest"]} rows={[{ size: "S", values: [91.44] }, { size: "M", values: [101.6] }]} />);
    expect(screen.getByText("101.6")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "inch" }));
    expect(screen.getByText("40.0")).toBeTruthy();
    expect(screen.getByText("Your size")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Choose size S" }));
    expect(fn).toHaveBeenCalledWith("S");
  });
  it("DeliveryEstimateCard picks a method", () => {
    const fn = vi.fn();
    render(<DeliveryEstimateCard onValueChange={fn} destination="Leeds LS1" methods={[{ id: "a", label: "Standard", arrives: "Thu 3 Dec", price: "Free" }, { id: "b", label: "Express", arrives: "Tue 1 Dec", price: "$6" }]} />);
    fireEvent.click(screen.getByRole("radio", { name: /Express/ }));
    expect(fn).toHaveBeenCalledWith("b");
    expect(screen.getByText("Arrives Tue 1 Dec")).toBeTruthy();
  });
  it("StickyCartBar adds and explains when disabled", () => {
    const fn = vi.fn();
    const { rerender } = render(<StickyCartBar name="Parka" price="$89" onAdd={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Add to cart" }));
    expect(fn).toHaveBeenCalled();
    rerender(<StickyCartBar name="Parka" price="$89" disabledReason="Choose a size" />);
    expect((screen.getByRole("button", { name: "Choose a size" }) as HTMLButtonElement).disabled).toBe(true);
  });
  it("SpecSheet folds groups", () => {
    render(<SpecSheet groups={[{ id: "a", title: "Size", rows: [{ label: "Weight", value: "1 kg" }] }, { id: "b", title: "Care", rows: [{ label: "Wash", value: "30C" }] }]} />);
    const b = screen.getByRole("button", { name: /Care/ });
    expect(b.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(b);
    expect(b.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByText("30C")).toBeTruthy();
  });
  it("BundleUpsellRow drops the discount when unticked", () => {
    const fn = vi.fn();
    render(<BundleUpsellRow onAddBundle={fn} discountPercent={10} items={[{ id: "a", name: "Camera", price: 100, locked: true }, { id: "b", name: "Case", price: 50 }]} />);
    expect(screen.getByRole("status").textContent).toContain("$135.00");
    fireEvent.click(screen.getByRole("checkbox", { name: /Case/ }));
    expect(screen.getByRole("status").textContent).toContain("no bundle discount");
    fireEvent.click(screen.getByRole("button", { name: "Add 1 to cart" }));
    expect(fn).toHaveBeenCalledWith(["a"]);
  });
  it("StockStepper stops at stock", () => {
    const fn = vi.fn();
    render(<StockStepper stock={3} defaultValue={2} onValueChange={fn} />);
    expect(screen.getByRole("status").textContent).toContain("Only 3 left");
    fireEvent.click(screen.getByRole("button", { name: "Increase quantity" }));
    expect(fn).toHaveBeenCalledWith(3);
    expect((screen.getByRole("button", { name: "Increase quantity" }) as HTMLButtonElement).disabled).toBe(true);
    expect(screen.getByRole("status").textContent).toContain("Maximum reached");
  });
  it("FreeShippingMeter states the amount left", () => {
    const { rerender } = render(<FreeShippingMeter subtotal={37.5} threshold={50} />);
    expect(screen.getByRole("status").textContent).toContain("$12.50");
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("75");
    rerender(<FreeShippingMeter subtotal={50} threshold={50} />);
    expect(screen.getByRole("status").textContent).toContain("Free shipping unlocked");
  });
  it("ReturnPolicyRow says included or not", () => {
    render(<ReturnPolicyRow policies={[{ id: "a", label: "30 day returns", included: true }, { id: "b", label: "Free return label", included: false }]} />);
    expect(screen.getByText("Included")).toBeTruthy();
    expect(screen.getByText("Not included")).toBeTruthy();
  });
  it("ProductQaThread asks, folds and votes", () => {
    const ask = vi.fn(), help = vi.fn();
    render(<ProductQaThread onAsk={ask} onHelpful={help} items={[{ id: "q", question: "Is it waterproof?", author: "Sam", date: "2 Nov", answers: [{ id: "a1", text: "Yes.", author: "Brand", date: "3 Nov", official: true, helpful: 4 }, { id: "a2", text: "Mostly.", author: "Lee", date: "4 Nov" }] }]} />);
    expect(screen.queryByText("Mostly.")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Show 1 more answer" }));
    expect(screen.getByText("Mostly.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Helpful (4)" }));
    expect(help).toHaveBeenCalledWith("a1");
    fireEvent.change(screen.getByLabelText("Ask a question"), { target: { value: "Machine washable?" } });
    fireEvent.click(screen.getByRole("button", { name: "Post question" }));
    expect(ask).toHaveBeenCalledWith("Machine washable?");
  });
  it("TrustStrip lists points", () => {
    render(<TrustStrip items={[{ id: "a", label: "Secure payment", detail: "256 bit", icon: "lock" }, { id: "b", label: "Free returns", icon: "return" }]} />);
    expect(screen.getAllByRole("listitem").length).toBe(2);
    expect(screen.getByText("Secure payment")).toBeTruthy();
  });
});
