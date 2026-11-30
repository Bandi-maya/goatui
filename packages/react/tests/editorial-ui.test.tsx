import * as React from "react";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import {
  ArticleCard,
  AuthorByline,
  CaptionFigure,
  SeriesNavigator,
  CommentJumpPill,
  BookmarkToggle,
} from "../src";

beforeAll(() => {
  class IO {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  // @ts-expect-error jsdom lacks IntersectionObserver
  global.IntersectionObserver = IO;
});

afterEach(cleanup);

describe("blog and editorial reader UI", () => {
  it("ArticleCard links the card and lists category and read time", () => {
    render(
      <ArticleCard aria-label="Token scales" title="Token scales that survive rebrands" excerpt="Naming things is easy until marketing calls." category="Design systems" readTime="6 min read" date="Nov 24" author="Asha Rao" href="#" />
    );
    const link = screen.getByRole("link");
    expect(link.getAttribute("href")).toBe("#");
    expect(link.textContent).toContain("Design systems");
    expect(link.textContent).toContain("6 min read");
    expect(link.textContent).toContain("Asha Rao");
  });

  it("AuthorByline toggles follow with aria-pressed", () => {
    const onFollowingChange = vi.fn();
    render(<AuthorByline aria-label="Byline Asha Rao" name="Asha Rao" meta="Staff writer" onFollowingChange={onFollowingChange} />);
    const btn = screen.getByRole("button", { name: "Follow" });
    expect(btn.getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(btn);
    expect(btn.getAttribute("aria-pressed")).toBe("true");
    expect(onFollowingChange).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: /following/i })).toBeTruthy();
    expect(screen.getByRole("region", { name: "Byline Asha Rao" }).textContent).toContain("AR");
  });

  it("CaptionFigure zooms on tap and shows caption with credit", () => {
    render(<CaptionFigure aria-label="Figure 1" src="/img/tokens.png" alt="Token scale diagram" caption="The scale after consolidation." credit="Illustration: D. Patel" />);
    const btn = screen.getByRole("button", { name: "Zoom in" });
    fireEvent.click(btn);
    expect(screen.getByRole("button", { name: "Zoom out" })).toBeTruthy();
    const img = screen.getByRole("img", { name: "Token scale diagram" });
    expect(img.className).toContain("scale-150");
    expect(screen.getByText(/scale after consolidation/)).toBeTruthy();
    expect(screen.getByText(/D. Patel/)).toBeTruthy();
  });

  it("SeriesNavigator walks parts with chevrons and disables at the ends", () => {
    const onSelect = vi.fn();
    const parts = [
      { id: "p1", title: "Naming" },
      { id: "p2", title: "Scales" },
      { id: "p3", title: "Theming" },
    ];
    render(<SeriesNavigator aria-label="Token series" series="Tokens deep dive" parts={parts} current={0} onSelect={onSelect} />);
    expect(screen.getByText("Part 1 of 3")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Previous part" }).hasAttribute("disabled")).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "Next part" }));
    expect(onSelect).toHaveBeenCalledWith(1);
  });

  it("CommentJumpPill jumps by link or button with a spoken count", () => {
    const onJump = vi.fn();
    const { rerender } = render(<CommentJumpPill count={14} href="#comments" />);
    const link = screen.getByRole("link", { name: "Jump to 14 comments" });
    expect(link.getAttribute("href")).toBe("#comments");
    rerender(<CommentJumpPill count={1} onJump={onJump} />);
    const btn = screen.getByRole("button", { name: "Jump to 1 comment" });
    fireEvent.click(btn);
    expect(onJump).toHaveBeenCalledTimes(1);
  });

  it("BookmarkToggle saves and unsaves, controlled or uncontrolled", () => {
    const onSavedChange = vi.fn();
    render(<BookmarkToggle withLabel onSavedChange={onSavedChange} />);
    const btn = screen.getByRole("button", { name: "Save bookmark" });
    expect(btn.getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(btn);
    expect(onSavedChange).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Remove bookmark" }).getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByText("Saved")).toBeTruthy();
  });
});
