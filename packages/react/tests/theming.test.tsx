import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ThemeModeSwitch, DensityToggle, RadiusPicker, AccentPicker, ContrastChip, TokenTable, ColorPalettePreview, SpacingScale, FontPairingCard, TypeScale, contrastRatio } from "../src";

beforeEach(() => {
  document.documentElement.className = "";
  document.documentElement.removeAttribute("data-density");
  document.documentElement.removeAttribute("style");
  Object.assign(navigator, { clipboard: { writeText: vi.fn().mockResolvedValue(undefined) } });
});

describe("ThemeModeSwitch", () => {
  it("toggles the dark class on the root", async () => {
    render(<ThemeModeSwitch defaultValue="light" />);
    expect(document.documentElement.classList.contains("dark")).toBe(false);
    await userEvent.click(screen.getByRole("radio", { name: "Dark" }));
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    await userEvent.click(screen.getByRole("radio", { name: "Light" }));
    expect(document.documentElement.classList.contains("dark")).toBe(false);
  });
  it("moves with arrow keys and reports", async () => {
    const onValueChange = vi.fn();
    render(<ThemeModeSwitch defaultValue="light" onValueChange={onValueChange} />);
    screen.getByRole("radio", { name: "Light" }).focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(onValueChange).toHaveBeenCalledWith("dark");
  });
});

describe("DensityToggle", () => {
  it("writes data-density", async () => {
    render(<DensityToggle />);
    expect(document.documentElement).toHaveAttribute("data-density", "comfortable");
    await userEvent.click(screen.getByRole("radio", { name: "Compact" }));
    expect(document.documentElement).toHaveAttribute("data-density", "compact");
  });
});

describe("RadiusPicker", () => {
  it("sets --goat-radius", async () => {
    render(<RadiusPicker />);
    await userEvent.click(screen.getByRole("radio", { name: "Sharp" }));
    expect(document.documentElement.style.getPropertyValue("--goat-radius")).toBe("0rem");
  });
});

describe("AccentPicker", () => {
  it("sets primary and ring tokens", async () => {
    render(<AccentPicker />);
    await userEvent.click(screen.getByRole("radio", { name: "Green" }));
    expect(document.documentElement.style.getPropertyValue("--goat-primary")).toBe("142 71% 35%");
    expect(document.documentElement.style.getPropertyValue("--goat-ring")).toBe("142 71% 35%");
  });
});

describe("ContrastChip", () => {
  it("computes the WCAG ratio", () => {
    expect(contrastRatio("#000000", "#ffffff")).toBeCloseTo(21, 0);
    render(<ContrastChip foreground="#777777" background="#ffffff" />);
    expect(screen.getByRole("status")).toHaveTextContent("Fail");
  });
  it("handles invalid input", () => {
    render(<ContrastChip foreground="nope" background="#fff" />);
    expect(screen.getByRole("status")).toHaveTextContent("Invalid color");
  });
});

describe("TokenTable", () => {
  it("filters and copies a token name", async () => {
    render(<TokenTable tokens={[{ name: "--goat-primary", value: "217 91% 60%" }, { name: "--goat-radius", value: "1rem" }]} />);
    await userEvent.type(screen.getByLabelText("Filter tokens"), "radius");
    expect(screen.queryByText("--goat-primary")).toBeNull();
    await userEvent.click(screen.getByRole("button", { name: "Copy --goat-radius" }));
    expect(navigator.clipboard.writeText).toHaveBeenCalledWith("--goat-radius");
    expect(screen.getByRole("button", { name: "Copy --goat-radius" })).toHaveTextContent("Copied");
  });
});

describe("ColorPalettePreview and SpacingScale", () => {
  it("copy values", async () => {
    render(<><ColorPalettePreview swatches={[{ token: "--goat-primary", label: "Primary" }]} /><SpacingScale steps={[8]} /></>);
    await userEvent.click(screen.getByRole("button", { name: "Copy --goat-primary" }));
    expect(navigator.clipboard.writeText).toHaveBeenCalledWith("var(--goat-primary)");
    await userEvent.click(screen.getByRole("button", { name: "Copy 8px" }));
    expect(navigator.clipboard.writeText).toHaveBeenCalledWith("8px");
  });
});

describe("FontPairingCard", () => {
  it("switches pairing and reports it", async () => {
    const onValueChange = vi.fn();
    render(<FontPairingCard onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole("radio", { name: "Mono and sans" }));
    expect(onValueChange).toHaveBeenCalledWith("mono-sans", expect.objectContaining({ id: "mono-sans" }));
    expect(screen.getByRole("heading", { level: 3 }).style.fontFamily).toContain("monospace");
  });
});

describe("TypeScale", () => {
  it("recalculates steps when the ratio changes", async () => {
    render(<TypeScale base={16} steps={1} />);
    expect(screen.getByText("20px")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("radio", { name: "Perfect fifth" }));
    expect(screen.getByText("24px")).toBeInTheDocument();
  });
});
