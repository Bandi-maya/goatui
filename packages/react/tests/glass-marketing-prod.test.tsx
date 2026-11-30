import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { GlassChecklist, GlassAuthCard, GlassStatsRow, GlassPricingCard, GlassTestimonialCard } from "../src";

beforeEach(() => {
  vi.stubGlobal("ResizeObserver", class { observe() {} disconnect() {} unobserve() {} });
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null as never);
  vi.spyOn(HTMLCanvasElement.prototype, "toDataURL").mockReturnValue("data:image/png;base64,");
});

describe("GlassChecklist", () => {
  it("toggles items and updates progress", async () => {
    const onItemToggle = vi.fn();
    render(<GlassChecklist items={[{ id: "a", label: "Install", done: true }, { id: "b", label: "Ship" }]} onItemToggle={onItemToggle} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "1");
    await userEvent.click(screen.getByRole("button", { name: "Ship" }));
    expect(onItemToggle).toHaveBeenCalledWith("b", true);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "2");
    await userEvent.click(screen.getByRole("button", { name: "Install" }));
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "1");
  });
});

describe("GlassAuthCard", () => {
  it("only submits a valid email, then shows the sent state", async () => {
    const onSubmit = vi.fn();
    render(<GlassAuthCard onSubmit={onSubmit} />);
    const send = screen.getByRole("button", { name: "Send magic link" });
    expect(send).toBeDisabled();
    await userEvent.type(screen.getByLabelText("Email"), "nope");
    expect(send).toBeDisabled();
    await userEvent.clear(screen.getByLabelText("Email"));
    await userEvent.type(screen.getByLabelText("Email"), "a@b.co");
    await userEvent.click(send);
    expect(onSubmit).toHaveBeenCalledWith("a@b.co");
    expect(screen.getByRole("status")).toHaveTextContent("Link sent to a@b.co");
  });
});

describe("GlassStatsRow", () => {
  it("renders a definition list of stats", () => {
    const { container } = render(<GlassStatsRow stats={[{ label: "Themes", value: "18" }, { label: "Stars", value: "2.1k" }]} />);
    expect(container.querySelector("dl")).not.toBeNull();
    expect(screen.getByText("2.1k")).toBeInTheDocument();
  });
});

describe("GlassPricingCard", () => {
  it("switches billing, changes price and reports the choice", async () => {
    const onSelect = vi.fn();
    render(<GlassPricingCard plan="Pro" monthly={15} yearly={12} features={["A"]} onSelect={onSelect} />);
    expect(screen.getByText("$12")).toBeInTheDocument();
    expect(screen.getByText(/save 20%/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("switch"));
    expect(screen.getByText("$15")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Start free trial" }));
    expect(onSelect).toHaveBeenCalledWith("monthly");
  });
});

describe("GlassTestimonialCard", () => {
  it("shows the quote, initials and an accessible rating", () => {
    render(<GlassTestimonialCard quote="Great." name="Ananya Rao" role="Design lead" rating={4} />);
    expect(screen.getByText("AR")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "4 out of 5 stars" })).toBeInTheDocument();
  });
});
