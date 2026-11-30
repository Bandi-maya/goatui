import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { GlassFooter, GlassHero, GlassNewsletterSignup } from "../src";

beforeEach(() => {
  vi.stubGlobal("ResizeObserver", class { observe() {} disconnect() {} unobserve() {} });
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null as never);
  vi.spyOn(HTMLCanvasElement.prototype, "toDataURL").mockReturnValue("data:image/png;base64,");
});

describe("GlassFooter", () => {
  it("renders brand, link columns and legal line", () => {
    render(<GlassFooter brand="GOAT UI" columns={[{ heading: "Docs", links: [{ label: "Theming", href: "/theming" }] }]} legal="2026" />);
    expect(screen.getByRole("link", { name: "Theming" })).toHaveAttribute("href", "/theming");
    expect(screen.getByRole("navigation", { name: "Footer" })).toBeInTheDocument();
  });
});

describe("GlassHero", () => {
  it("renders the headline and fires actions", async () => {
    const onClick = vi.fn();
    render(<GlassHero headline="Hello" primary={{ label: "Go", onClick }} secondary={{ label: "Docs", href: "/docs" }} />);
    expect(screen.getByRole("heading", { level: 1, name: "Hello" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Go" }));
    expect(onClick).toHaveBeenCalled();
    expect(screen.getByRole("link", { name: "Docs" })).toHaveAttribute("href", "/docs");
  });
});

describe("GlassNewsletterSignup", () => {
  it("enables Subscribe only for a valid email, then shows thanks", async () => {
    const onSubmit = vi.fn();
    render(<GlassNewsletterSignup onSubmit={onSubmit} />);
    const btn = screen.getByRole("button", { name: "Subscribe" });
    expect(btn).toBeDisabled();
    await userEvent.type(screen.getByLabelText("Email address"), "a@b.co");
    expect(btn).toBeEnabled();
    await userEvent.click(btn);
    expect(onSubmit).toHaveBeenCalledWith("a@b.co");
    expect(screen.getByText(/on the list/)).toBeInTheDocument();
  });
});
