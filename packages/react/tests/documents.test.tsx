import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { InvoiceSheet, ReceiptSlip, ResumePage, ReportCover, LetterTemplate, PdfToolbar, PageThumbnailStrip, AnnotationPins, SignatureBlock, WatermarkOverlay } from "../src";

describe("InvoiceSheet", () => {
  it("computes subtotal, discount, tax and total and prints", async () => {
    const onPrint = vi.fn();
    render(<InvoiceSheet number="1001" issued="1 Nov" due="30 Nov" from={{ name: "A" }} to={{ name: "B" }} lines={[{ id: "1", description: "Design", quantity: 2, unitPrice: 100 }, { id: "2", description: "Build", quantity: 1, unitPrice: 300 }]} taxRate={0.1} discount={50} onPrint={onPrint} />);
    expect(screen.getByText("Subtotal").nextSibling).toHaveTextContent("$500.00");
    expect(screen.getByText("Total due").nextSibling).toHaveTextContent("$495.00");
    await userEvent.click(screen.getByRole("button", { name: "Print invoice" }));
    expect(onPrint).toHaveBeenCalled();
  });
});

describe("ReceiptSlip", () => {
  it("adds tax to the total", () => {
    render(<ReceiptSlip merchant="Cafe" date="today" items={[{ id: "1", name: "Tea", quantity: 2, price: 5 }]} taxRate={0.2} payment="Visa 4242" />);
    expect(screen.getByText("Total").nextSibling).toHaveTextContent("$12.00");
    expect(screen.getByText(/Visa 4242/)).toBeInTheDocument();
  });
});

describe("ResumePage, ReportCover, LetterTemplate", () => {
  it("render their content", () => {
    render(<><ResumePage name="Ada" sections={[{ heading: "Experience", entries: [{ id: "1", title: "Engineer", bullets: ["Built it"] }] }]} skills={["TS", "CSS"]} /><ReportCover title="Annual report" author="Team" /><LetterTemplate sender={{ name: "Ada" }} recipient={{ name: "Bob" }} date="1 Nov" paragraphs={["Hello there."]} /></>);
    expect(screen.getByRole("heading", { name: "Ada" })).toBeInTheDocument();
    expect(screen.getByText("TS, CSS")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Annual report" })).toBeInTheDocument();
    expect(screen.getByText("Dear Bob,")).toBeInTheDocument();
  });
});

describe("PdfToolbar", () => {
  it("steps pages, jumps by typing and clamps zoom", async () => {
    const onPageChange = vi.fn();
    render(<PdfToolbar pageCount={5} onPageChange={onPageChange} defaultZoom={375} />);
    expect(screen.getByRole("button", { name: "Previous page" })).toBeDisabled();
    await userEvent.click(screen.getByRole("button", { name: "Next page" }));
    expect(onPageChange).toHaveBeenCalledWith(2);
    const box = screen.getByLabelText("Page number");
    await userEvent.clear(box);
    await userEvent.type(box, "99{Enter}");
    expect(onPageChange).toHaveBeenLastCalledWith(5);
    await userEvent.click(screen.getByRole("button", { name: "Zoom in" }));
    expect(screen.getByLabelText("Zoom level")).toHaveTextContent("400%");
    expect(screen.getByRole("button", { name: "Zoom in" })).toBeDisabled();
    await userEvent.click(screen.getByRole("button", { name: "Reset" }));
    expect(screen.getByLabelText("Zoom level")).toHaveTextContent("100%");
  });
});

describe("PageThumbnailStrip", () => {
  it("selects with click and arrow keys", async () => {
    const onValueChange = vi.fn();
    render(<PageThumbnailStrip pages={[{ id: "a", label: "Cover" }, { id: "b", label: "Intro" }]} onValueChange={onValueChange} />);
    screen.getByRole("option", { name: "Page 1: Cover" }).focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(onValueChange).toHaveBeenCalledWith("b");
    expect(screen.getByRole("option", { name: "Page 2: Intro" })).toHaveAttribute("aria-selected", "true");
  });
});

describe("AnnotationPins", () => {
  it("adds, resolves and deletes a pin", async () => {
    const onPinsChange = vi.fn();
    render(<AnnotationPins onPinsChange={onPinsChange}><p data-testid="surface">Page</p></AnnotationPins>);
    await userEvent.click(screen.getByRole("button", { name: "Add pin" }));
    fireEvent.click(screen.getByTestId("surface"), { clientX: 10, clientY: 10 });
    await userEvent.type(screen.getByLabelText("Comment"), "Fix typo");
    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(onPinsChange).toHaveBeenCalledWith([expect.objectContaining({ text: "Fix typo" })]);
    await userEvent.click(screen.getByRole("button", { name: "Resolve" }));
    expect(screen.getByRole("button", { name: "Comment 1, resolved" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Delete" }));
    expect(screen.queryByRole("button", { name: /Comment 1/ })).toBeNull();
  });
});

describe("SignatureBlock", () => {
  it("applies a typed signature and clears it", async () => {
    const onChange = vi.fn();
    render(<SignatureBlock signer="Ada Lovelace" onChange={onChange} />);
    expect(screen.getByRole("button", { name: "Apply" })).toBeDisabled();
    await userEvent.type(screen.getByLabelText("Type your name"), "Ada");
    await userEvent.click(screen.getByRole("button", { name: "Apply" }));
    expect(onChange).toHaveBeenCalledWith({ mode: "typed", value: "Ada" });
    expect(screen.getByRole("status")).toHaveTextContent("Signed as Ada Lovelace");
    await userEvent.click(screen.getByRole("button", { name: "Clear" }));
    expect(onChange).toHaveBeenLastCalledWith(null);
  });
  it("switches to draw mode", async () => {
    render(<SignatureBlock signer="Ada" />);
    await userEvent.click(screen.getByRole("radio", { name: "Draw" }));
    expect(screen.getByRole("img", { name: "Signature drawing area" })).toBeInTheDocument();
  });
});

describe("WatermarkOverlay", () => {
  it("shows and hides the watermark", () => {
    const { container, rerender } = render(<WatermarkOverlay text="DRAFT"><p>Body</p></WatermarkOverlay>);
    expect(container.querySelector("text")?.textContent).toBe("DRAFT");
    rerender(<WatermarkOverlay text="DRAFT" visible={false}><p>Body</p></WatermarkOverlay>);
    expect(container.querySelector("text")).toBeNull();
  });
});
