import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import {
  GoatProvider,
  isGoatTheme,
  themeMode,
  useGoatTheme,
} from "../src/provider/goat-provider";

function ThemeProbe() {
  const { theme, mode, toggleTheme } = useGoatTheme();
  return (
    <button data-testid="probe" data-theme={theme} data-mode={mode} onClick={toggleTheme}>
      probe
    </button>
  );
}

describe("themeMode", () => {
  it("classifies light and dark themes", () => {
    expect(themeMode("goat-light")).toBe("light");
    expect(themeMode("glass-frost")).toBe("light");
    expect(themeMode("goat-dark")).toBe("dark");
    expect(themeMode("leather-black")).toBe("dark");
  });
});

describe("isGoatTheme", () => {
  it("accepts known themes and rejects others", () => {
    expect(isGoatTheme("cyber-neon")).toBe(true);
    expect(isGoatTheme("dracula")).toBe(false);
    expect(isGoatTheme(undefined)).toBe(false);
  });
});

describe("GoatProvider", () => {
  it("applies the theme and mode classes to the document root", () => {
    render(
      <GoatProvider defaultTheme="midnight-blue">
        <div />
      </GoatProvider>
    );
    expect(document.documentElement).toHaveClass("theme-midnight-blue", "dark");
  });

  it("persists the theme and toggles between light and dark", () => {
    render(
      <GoatProvider>
        <ThemeProbe />
      </GoatProvider>
    );
    const probe = screen.getByTestId("probe");
    expect(probe).toHaveAttribute("data-theme", "goat-light");
    fireEvent.click(probe);
    expect(probe).toHaveAttribute("data-theme", "goat-dark");
    expect(document.documentElement).toHaveClass("theme-goat-dark", "dark");
    expect(window.localStorage.getItem("goat-theme")).toBe("goat-dark");
  });

  it("restores a stored theme on mount", () => {
    window.localStorage.setItem("goat-theme", "luxury-gold");
    render(
      <GoatProvider>
        <ThemeProbe />
      </GoatProvider>
    );
    expect(screen.getByTestId("probe")).toHaveAttribute("data-theme", "luxury-gold");
    expect(document.documentElement).toHaveClass("theme-luxury-gold");
  });

  it("supports controlled usage without writing storage", () => {
    render(
      <GoatProvider theme="enterprise-gray">
        <ThemeProbe />
      </GoatProvider>
    );
    const probe = screen.getByTestId("probe");
    expect(probe).toHaveAttribute("data-theme", "enterprise-gray");
    fireEvent.click(probe);
    expect(probe).toHaveAttribute("data-theme", "enterprise-gray");
    expect(window.localStorage.getItem("goat-theme")).toBeNull();
  });

  it("reports theme changes through onThemeChange", () => {
    const onThemeChange = vi.fn();
    render(
      <GoatProvider onThemeChange={onThemeChange}>
        <ThemeProbe />
      </GoatProvider>
    );
    fireEvent.click(screen.getByTestId("probe"));
    expect(onThemeChange).toHaveBeenCalledWith("goat-dark");
  });
});
