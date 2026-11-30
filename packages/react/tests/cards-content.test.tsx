import { describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { NewsArticle } from "../src/components/news-article";
import { PackageTracker } from "../src/components/package-tracker";
import { JobPosting } from "../src/components/job-posting";
import { CountdownCard } from "../src/components/countdown-card";
import { CourseCard } from "../src/components/course-card";
import { Postcard } from "../src/components/postcard";

describe("NewsArticle", () => {
  it("renders an article and toggles save", () => {
    render(<NewsArticle paper="The Ledger" headline="Bell is back" standfirst="After forty years." byline="By P. Nair" />);
    expect(screen.getByRole("article")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(screen.getByRole("button", { name: "Saved" })).toHaveAttribute("aria-pressed", "true");
  });
});

describe("PackageTracker", () => {
  const stops = [
    { title: "Label created", detail: "Portland", done: true },
    { title: "Delivered", detail: "Expected", done: false },
  ];
  it("lists stops with state for assistive tech and toggles notify", () => {
    const onNotifyChange = vi.fn();
    render(<PackageTracker title="Parcel" stops={stops} onNotifyChange={onNotifyChange} />);
    expect(screen.getByText("(done)", { exact: false })).toBeInTheDocument();
    const sw = screen.getByRole("switch");
    expect(sw).toHaveAttribute("aria-checked", "true");
    fireEvent.click(sw);
    expect(onNotifyChange).toHaveBeenCalledWith(false);
  });
});

describe("JobPosting", () => {
  it("bookmarks and applies once", () => {
    const onApply = vi.fn();
    render(<JobPosting role="Designer" company="Fieldnote" tags={["Design systems"]} onApply={onApply} />);
    fireEvent.click(screen.getByRole("button", { name: "Bookmark this role" }));
    expect(screen.getByRole("button", { name: "Remove bookmark" })).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(screen.getByRole("button", { name: "Easy apply" }));
    expect(onApply).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button", { name: "Applied" })).toBeDisabled();
  });
});

describe("CountdownCard", () => {
  it("ticks down once a second and completes", () => {
    vi.useFakeTimers();
    const onComplete = vi.fn();
    render(<CountdownCard title="Launch in" seconds={2} onComplete={onComplete} />);
    expect(screen.getByRole("timer")).toHaveAttribute("aria-label", "0 days, 0 hours, 0 minutes, 2 seconds");
    act(() => { vi.advanceTimersByTime(2000); });
    expect(screen.getByRole("timer")).toHaveAttribute("aria-label", "0 days, 0 hours, 0 minutes, 0 seconds");
    expect(onComplete).toHaveBeenCalledTimes(1);
    vi.useRealTimers();
  });
});

describe("CourseCard", () => {
  it("reports progress and expands modules", () => {
    const onResume = vi.fn();
    render(<CourseCard title="Latin skeleton" modules={[{ title: "Anatomy", length: "38 min", done: true }, { title: "Spacing", length: "44 min", done: false }]} onResume={onResume} />);
    expect(screen.getByRole("img", { name: "1 of 2 modules complete" })).toBeInTheDocument();
    const toggle = screen.getByRole("button", { name: "Show modules" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(toggle);
    expect(screen.getByRole("button", { name: "Hide modules" })).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(screen.getByRole("button", { name: "Resume" }));
    expect(onResume).toHaveBeenCalled();
  });
});

describe("Postcard", () => {
  it("flips between the view and the note", () => {
    const onFlippedChange = vi.fn();
    render(<Postcard caption="HAMPI" message="Wish you were here" address={["Asha Rao", "14 Fig Tree Lane"]} onFlippedChange={onFlippedChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Read the note" }));
    expect(onFlippedChange).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "See the view" })).toBeInTheDocument();
  });
});
